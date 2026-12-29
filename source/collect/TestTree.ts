import type { SuppressedError } from "#layers";
import type * as ts from "#typescript";
import type { ExpectNode } from "./ExpectNode.js";
import type { TestTreeNode } from "./TestTreeNode.js";

export class TestTree {
  children: Array<TestTreeNode | ExpectNode> = [];
  diagnostics: Set<ts.Diagnostic>;
  hasOnly = false;
  sourceFile: ts.SourceFile;
  suppressedErrors: Array<SuppressedError> | undefined;

  constructor(sourceFile: ts.SourceFile, diagnostics: Set<ts.Diagnostic>) {
    this.sourceFile = sourceFile;
    this.diagnostics = diagnostics;
  }
}
