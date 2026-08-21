/**
 * Browser build of the simulator (`npm run build-browser`), from browser/index.ts to dist/bundle/.
 *
 * The simulator is written for Node. Rather than changing its code, which would conflict with
 * upstream, this build substitutes what it uses from Node:
 * - `fs`, `path`, `node:util` and the lib/index.ts barrel are aliased to browser/shims/;
 * - files that call `require` with a computed path, or use `__dirname`, get local versions of them,
 *   backed by browser/modules.ts, which serves the files they load from `BUNDLED_FILES`;
 * - Node's `global` becomes `globalThis`, and the server's global `Dex` is imported where it's used.
 */
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import dts from 'vite-plugin-dts';

const root = dirname(fileURLToPath(import.meta.url));

/**
 * The files the simulator loads at runtime with `require`, served by browser/modules.ts. Only these
 * are bundled, and only their mods are loaded:
 * - to add a mod, add '/data/mods/<mod>/*.ts' (and those of the mods it inherits from);
 * - to add a language, add '/data/text/<language>/*.ts';
 * - random formats also need their team generator, see `getGenerator` in sim/teams.ts.
 */
const BUNDLED_FILES = [
	'/data/*.ts',
	'/data/text/*.ts',
	'/data/mods/champions/*.ts',
	'/data/random-battles/{gen9,gen9baby,gen9cap,gen9ffa,champions}/teams.ts',
	'/config/formats.ts',
	'/config/custom-formats.ts',
];

/** `virtual:bundled-files`: the modules of `BUNDLED_FILES`, keyed by path. */
function bundledFiles(): Plugin {
	const id = 'virtual:bundled-files';
	return {
		name: 'ps-bundled-files',
		resolveId: source => (source === id ? `\0${id}` : undefined),
		load: loadedId => (loadedId === `\0${id}` ?
			`export default import.meta.glob(${JSON.stringify(BUNDLED_FILES)}, { eager: true });` : undefined),
	};
}

const shim = (name: string) => resolve(root, `browser/shims/${name}.ts`);

function nodeCompat(): Plugin {
	const dynamicRequire = /\brequire(?:\.resolve)?\(\s*[^\s'")]/;
	return {
		name: 'ps-node-compat',
		enforce: 'pre',
		transform(code, id) {
			const file = relative(root, id.split('?')[0]).replaceAll('\\', '/');
			if (!/^(config|data|lib|sim)\/.*\.ts$/.test(file)) return;

			const prelude = [];
			if (dynamicRequire.test(code)) {
				const modules = JSON.stringify(resolve(root, 'browser/modules.ts'));
				prelude.push(`import { createRequire as __createRequire } from ${modules};`);
				prelude.push(`const require = __createRequire(${JSON.stringify(`/${file}`)});`);
			}
			if (/\b__dirname\b/.test(code)) prelude.push(`const __dirname = ${JSON.stringify(`/${dirname(file)}`)};`);
			if (!prelude.length) return;
			return { code: `${prelude.join('\n')}\n${code}`, map: null };
		},
	};
}

export default defineConfig({
	plugins: [bundledFiles(), nodeCompat(), dts({ tsconfigPath: './tsconfig.lib.json' })],
	resolve: {
		alias: [
			{ find: /^(node:)?fs$/, replacement: shim('fs') },
			{ find: /^(node:)?path$/, replacement: shim('path') },
			{ find: /^(node:)?util$/, replacement: shim('util') },
			{ find: /^(\.\.\/)+lib$/, replacement: shim('lib') },
		],
	},
	define: {
		global: 'globalThis',
	},
	build: {
		outDir: 'dist/bundle',
		lib: {
			entry: resolve(root, 'browser/index.ts'),
			name: 'pokemonShowdown',
			fileName: format => `pokemon-showdown.${format === 'es' ? 'mjs' : 'umd.cjs'}`,
		},
		rolldownOptions: {
			transform: {
				inject: { Dex: [resolve(root, 'sim/dex.ts'), 'Dex'] },
			},
		},
	},
});
