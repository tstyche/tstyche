import { environmentOptions } from "#environment";
import { OutputService, prologueText } from "#output";
import { Runner } from "#runner";
import { BaseReporter } from "./BaseReporter.js";
import type { ReporterEvent } from "./types.js";

export class PrologueReporter extends BaseReporter {
  on([event]: ReporterEvent): void {
    switch (event) {
      case "run:start":
        if (this.resolvedConfig.watch) {
          if (!environmentOptions.noInteractive) {
            OutputService.clearTerminal();
          }

          break;
        }

        OutputService.writeMessage(prologueText(Runner.version, this.resolvedConfig.rootPath));
        break;
    }
  }
}
