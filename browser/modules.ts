/**
 * The simulator loads its data with Node's `require`, from paths it computes at runtime. A bundle
 * can't do that, so the files it loads are bundled ahead of time (see `BUNDLED_FILES` in
 * vite.config.mts), keyed by their path from the project root, and `createRequire` serves them
 * instead (see `nodeCompat` in vite.config.mts). Only the mods of the bundled files are loaded.
 */
import MODULES from 'virtual:bundled-files';

export function normalize(path: string) {
	const parts: string[] = [];
	for (const part of path.split('/')) {
		if (part === '..') {
			parts.pop();
		} else if (part && part !== '.') {
			parts.push(part);
		}
	}
	return `/${parts.join('/')}`;
}

/** The names of the bundled files and directories in `dir`. */
export function readdir(dir: string) {
	const prefix = `${normalize(dir)}/`;
	const names = new Set<string>();
	for (const path in MODULES) {
		if (path.startsWith(prefix)) names.add(path.slice(prefix.length).split('/')[0]);
	}
	return [...names];
}

const BUNDLED_MODS = new Set(['gen9', ...readdir('/data/mods')]);

/** The simulator rejects formats whose mod isn't loaded, so leave out those of mods that aren't bundled. */
function withBundledFormats(formatsModule: AnyObject) {
	if (!Array.isArray(formatsModule.Formats)) return formatsModule;
	const Formats = formatsModule.Formats.filter((format: AnyObject) => !format.mod || BUNDLED_MODS.has(format.mod));
	return { ...formatsModule, Formats };
}

const loaded: { [path: string]: AnyObject } = {};

function load(path: string) {
	if (!loaded[path]) {
		const loadedModule = MODULES[path];
		loaded[path] = path.startsWith('/config/') ? withBundledFormats(loadedModule) : loadedModule;
	}
	return loaded[path];
}

/** Like Node's `createRequire`, but for the files bundled above. */
export function createRequire(fromFile: string) {
	const dir = fromFile.slice(0, fromFile.lastIndexOf('/'));
	const resolve = (id: string) => {
		const path = normalize(id.startsWith('/') ? id : `${dir}/${id}`);
		for (const candidate of [path, `${path}.ts`, `${path}/index.ts`]) {
			if (candidate in MODULES) return candidate;
		}
		throw Object.assign(new Error(`Cannot find module '${id}': it isn't bundled, see browser/modules.ts`), {
			code: 'MODULE_NOT_FOUND',
		});
	};
	return Object.assign((id: string) => load(resolve(id)), { resolve });
}
