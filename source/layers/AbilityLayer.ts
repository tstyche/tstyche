import type { ExpectNode } from "#collect";
import { diagnosticBelongsToNode } from "#diagnostic";
import type { TextEditor } from "#editor";
import type * as ts from "#typescript";

export class AbilityLayer {
  #editor: TextEditor;
  #nodes: Array<ExpectNode> = [];
  #ts: ts.TypeScript;

  constructor(ts: ts.TypeScript, editor: TextEditor) {
    this.#ts = ts;
    this.#editor = editor;
  }

  close(diagnostics: Array<ts.Diagnostic>): void {
    for (const diagnostic of diagnostics) {
      const owner = this.#nodes.findLast(
        (node) =>
          diagnosticBelongsToNode(diagnostic, node.matcherNode) || diagnosticBelongsToNode(diagnostic, node.source),
      );

      owner?.abilityDiagnostics.add(diagnostic);
    }

    this.#nodes = [];
  }

  hasChanges(): boolean {
    return this.#nodes.length > 0;
  }

  visitExpect(expect: ExpectNode): void {
    switch (expect.matcherNameNode.name.text) {
      case "toAcceptProps":
        this.#toAcceptProps(expect);
        break;

      case "toBeApplicable":
        this.#toBeApplicable(expect);
        break;

      case "toBeCallableWith":
        this.#toBeCallableWith(expect);
        break;

      case "toBeConstructableWith":
        this.#toBeConstructableWith(expect);
        break;

      case "toBeInstantiableWith":
        this.#toBeInstantiableWith(expect);
        break;

      case "toHaveProperty":
        this.#toHaveProperty(expect);
        break;

      default:
        return;
    }

    this.#nodes.push(expect);
  }

  #toAcceptProps(expect: ExpectNode): void {
    const sourceNode = expect.source[0];
    const targetNode = expect.target?.[0];

    if (
      !sourceNode ||
      !targetNode ||
      !this.#ts.isCapitaizedIdentifierLike(sourceNode) ||
      !this.#ts.isObjectLiteralExpression(targetNode) ||
      !targetNode.properties.every(
        (property) =>
          (this.#ts.isPropertyAssignment(property) &&
            (this.#ts.isIdentifier(property.name) || this.#ts.isStringLiteral(property.name))) ||
          this.#ts.isShorthandPropertyAssignment(property) ||
          this.#ts.isSpreadAssignment(property),
      )
    ) {
      return;
    }

    const expectStart = expect.node.getStart();
    const matcherNameEnd = expect.matcherNameNode.getEnd();
    const matcherNodeEnd = expect.matcherNode.getEnd();

    const semicolon = this.#semicolon(expect);
    const sourceText = sourceNode.getText();

    if (this.#ts.belongsToArgumentList(sourceNode)) {
      this.#editor
        .eraseTrailingComma(expect.source)
        .erase(expectStart, matcherNodeEnd)
        .update(expectStart, matcherNameEnd, semicolon)
        .update(sourceNode.getStart() - 1, sourceNode.getEnd(), `<${sourceText}`);
    } else {
      const id = ["SC", expectStart, Date.now().toString(36)].join("_");

      this.#editor
        .erase(expectStart, matcherNodeEnd)
        .update(expectStart, matcherNameEnd, `${semicolon}const ${id} = undefined as any as ${sourceText};<${id}`);
    }

    // The target object lies inside the erased range, so each part has to be written back.
    for (const property of targetNode.properties) {
      if (this.#ts.isPropertyAssignment(property)) {
        const { name, initializer } = property;
        const nameText = this.#ts.isStringLiteral(name) ? ` ${name.getText().slice(1, -1)} ` : name.getText();

        this.#editor.update(name.getStart(), name.getEnd(), nameText);
        this.#wrapInBraces(initializer, "={");
      } else if (this.#ts.isShorthandPropertyAssignment(property)) {
        this.#restore(property.name);
        this.#editor.insert(property.getEnd() + 1, `={${property.name.getText()}}`);
      } else if (this.#ts.isSpreadAssignment(property)) {
        this.#wrapInBraces(property, "{");
      }
    }

    this.#editor.insert(matcherNodeEnd, "/>");
  }

  #toBeApplicable(expect: ExpectNode): void {
    this.#editor
      .erase(expect.node.getStart(), expect.node.expression.getEnd())
      .erase(expect.node.getEnd(), expect.matcherNameNode.getEnd());
  }

  #toBeCallableWith(expect: ExpectNode): void {
    const sourceNode = expect.source[0];

    if (!sourceNode) {
      return;
    }

    this.#replaceExpect(expect, sourceNode, {
      end: expect.matcherNameNode.getEnd(),
      fallback: `(undefined as any as ${sourceNode.getFullText()})`,
    });
  }

  #toBeConstructableWith(expect: ExpectNode): void {
    const sourceNode = expect.source[0];

    if (!sourceNode) {
      return;
    }

    this.#replaceExpect(expect, sourceNode, {
      end: expect.matcherNameNode.getEnd(),
      keyword: "new",
      fallback: `new (undefined as any as ${sourceNode.getFullText()})`,
    });
  }

  #toBeInstantiableWith(expect: ExpectNode): void {
    const sourceNode = expect.source[0];
    const targetNode = expect.target?.[0];

    if (
      !sourceNode ||
      !targetNode ||
      !this.#ts.isIdentifierLike(sourceNode) ||
      !this.#ts.isTupleTypeNode(targetNode) ||
      targetNode.elements.some(
        (element) =>
          this.#ts.isNamedTupleMember(element) ||
          this.#ts.isOptionalTypeNode(element) ||
          this.#ts.isRestTypeNode(element),
      )
    ) {
      return;
    }

    const sourceText = this.#ts.isTypeReferenceNode(sourceNode)
      ? sourceNode.typeName.getFullText()
      : sourceNode.getFullText();

    this.#replaceExpect(expect, sourceNode, {
      end: expect.matcherNode.getEnd(),
      fallback: `undefined as any as ${sourceText}`,
    });

    if (this.#ts.belongsToArgumentList(sourceNode) && this.#ts.isExpressionWithTypeArguments(sourceNode)) {
      this.#editor.erase(sourceNode.expression.getEnd(), sourceNode.getEnd());
    }

    const targetText = targetNode.getText().slice(1, -1);

    if (targetText.trim().length > 0) {
      this.#editor.update(
        targetNode.getFullStart(),
        targetNode.getEnd(),
        `<${targetText}>`.padStart(targetNode.getFullWidth()),
      );
    }
  }

  #toHaveProperty(expect: ExpectNode): void {
    const sourceNode = expect.source[0];
    const targetNode = expect.target?.[0];

    if (!sourceNode || !targetNode) {
      return;
    }

    this.#replaceExpect(expect, sourceNode, {
      end: expect.matcherNode.getEnd(),
      fallback: `(undefined as any as ${sourceNode.getFullText()})`,
    });

    const targetText = targetNode.getText();

    if (targetText.trim().length > 0) {
      this.#editor.update(
        targetNode.getFullStart() - 1,
        targetNode.getEnd() + 1,
        `[${targetText}]`.padStart(targetNode.getFullWidth()),
      );
    }
  }

  #replaceExpect(
    expect: ExpectNode,
    sourceNode: ExpectNode["source"][number],
    { end, keyword = "", fallback }: { end: number; keyword?: string; fallback: string },
  ): void {
    const expectStart = expect.node.getStart();
    const semicolon = this.#semicolon(expect);

    if (this.#ts.belongsToArgumentList(sourceNode)) {
      this.#editor
        .eraseTrailingComma(expect.source)
        .update(expectStart, expect.node.expression.getEnd(), [semicolon, keyword].filter(Boolean).join(" "))
        .erase(expect.node.getEnd(), end);
    } else {
      this.#editor.update(expectStart, end, semicolon + fallback);
    }
  }

  #semicolon(expect: ExpectNode): ";" | "" {
    return this.#ts.isChildOfExpressionStatement(expect.matcherNode) ? ";" : "";
  }

  #restore(node: ts.Node): void {
    this.#editor.update(node.getStart(), node.getEnd(), node.getText());
  }

  #wrapInBraces(node: ts.Node, opening: "{" | "={"): void {
    this.#editor.insert(node.getStart(), opening);
    this.#restore(node);
    this.#editor.insert(node.getEnd(), "}");
  }
}
