import type { ExpectNode } from "#collect";
import { Diagnostic, DiagnosticOrigin, type DiagnosticsHandler } from "#diagnostic";
import { AbilityMatcherBase } from "./AbilityMatcherBase.js";
import { ExpectDiagnosticText } from "./ExpectDiagnosticText.js";
import type { ArgumentNode, MatchResult } from "./types.js";

export class ToBeInstantiableWith extends AbilityMatcherBase {
  explainText = ExpectDiagnosticText.isInstantiable;
  explainNotText = ExpectDiagnosticText.isNotInstantiable;

  match(
    expectNode: ExpectNode,
    sourceNode: ArgumentNode,
    targetNode: ArgumentNode,
    onDiagnostics: DiagnosticsHandler<Array<Diagnostic>>,
  ): MatchResult | undefined {
    if (!this.ts.isIdentifierLike(sourceNode)) {
      let text: string;

      if (this.ts.belongsToArgumentList(sourceNode)) {
        text = ExpectDiagnosticText.argumentMustBe("an instantiable expression");
      } else {
        text = ExpectDiagnosticText.typeArgumentMustBe("an instantiable type");
      }

      const origin = DiagnosticOrigin.fromNode(sourceNode);

      onDiagnostics([Diagnostic.error(text, origin)]);

      return;
    }

    if (!this.ts.isTupleTypeNode(targetNode)) {
      const text = ExpectDiagnosticText.typeArgumentMustBe("a tuple type");
      const origin = DiagnosticOrigin.fromNode(targetNode);

      onDiagnostics([Diagnostic.error(text, origin)]);

      return;
    }

    const diagnostics: Array<Diagnostic> = [];

    for (const element of targetNode.elements) {
      let text: string | undefined;
      let origin: DiagnosticOrigin | undefined;

      if (this.ts.isNamedTupleMember(element)) {
        text = "Tuple members must not be labeled.";
        origin = DiagnosticOrigin.fromNode(element.name);
      } else if (this.ts.isOptionalTypeNode(element)) {
        text = "Tuple members must not be optional.";
        origin = DiagnosticOrigin.fromNode(element);
      } else if (this.ts.isRestTypeNode(element)) {
        text = "Tuple members must not be rest or spread elements.";
        origin = DiagnosticOrigin.fromNode(element);
      }

      if (text != null) {
        diagnostics.push(Diagnostic.error(text, origin));
      }
    }

    if (diagnostics.length > 0) {
      onDiagnostics(diagnostics);

      return;
    }

    return {
      explain: () => this.explain(expectNode, sourceNode, targetNode, () => this.getTypeArgumentCountText(targetNode)),
      isMatch: expectNode.abilityDiagnostics.size === 0,
    };
  }
}
