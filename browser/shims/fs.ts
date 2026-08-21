/**
 * Replaces Node's `fs` in the browser build (see vite.config.mts): the simulator only uses it to
 * list the mods, which are the ones bundled by browser/modules.ts.
 */
import { readdir } from '../modules';

export function readdirSync(dir: string) {
	return readdir(dir);
}
