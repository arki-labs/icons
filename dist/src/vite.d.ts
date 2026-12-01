import type { Plugin } from 'vite';
/** Every icon that has its own module under `dist/csr`, by base name (`Heart`, not `HeartIcon`). */
export declare function phosphorIconNames(): ReadonlySet<string>;
/**
 * Rewrite the icon imports of one module. Pure: the same code and icon set
 * give the same output, and code without icon imports comes back unchanged.
 */
export declare function rewriteIconImports(code: string, icons: ReadonlySet<string>): string;
/**
 * The Vite plugin. Runs before every other transform, on the app's own
 * modules and the workspace packages Vite bundles; never on `node_modules`,
 * whose icon imports are already per icon or are the index itself.
 *
 * In `vite dev` it also lists every icon module in `optimizeDeps.include`.
 * Vite's startup scan reads source before this rewrite, so it never sees the
 * per-icon paths. Without the list, the first page that shows a new icon makes
 * Vite rebuild its dependency cache under a new version tag, and an open tab
 * then runs two copies of React ("reading 'useMemoCache'" of null). Bundling
 * all 1,500 icons costs about 2 s once per cold cache; the browser still loads
 * only the icons a page imports.
 */
export declare function phosphorPerIcon(): Plugin;
//# sourceMappingURL=vite.d.ts.map