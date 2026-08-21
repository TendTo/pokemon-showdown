/**
 * Replaces Node's `path` in the browser build (see vite.config.mts). Paths are relative to the
 * project root, matching browser/modules.ts.
 */
import { normalize } from '../modules';

export function resolve(...paths: string[]) {
	let resolved = '/';
	for (const path of paths) {
		resolved = path.startsWith('/') ? path : `${resolved}/${path}`;
	}
	return normalize(resolved);
}
