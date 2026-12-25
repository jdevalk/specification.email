// Lets scripts/test-protocol.mjs load the Worker's TypeScript sources directly.
// Wrangler bundles the Worker, so its relative imports have no extension
// (`from "./tools"`). Node needs one, so this adds `.ts`. Load it with --import:
// a hook registered from the test file itself would run too late.
import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, next) {
    const local =
      specifier.startsWith(".") && !context.parentURL?.includes("/node_modules/");
    const extensionless = local && !/\.[cm]?[jt]s(on)?$/.test(specifier);
    return next(extensionless ? `${specifier}.ts` : specifier, context);
  },
});
