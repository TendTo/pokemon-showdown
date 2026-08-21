/**
 * Replaces Node's `util` in the browser build (see vite.config.mts).
 */

/**
 * A stricter-than-needed stand-in for Node's `util.isDeepStrictEqual`: it may report equal values
 * as different (the simulator only uses it to share identical species between mods), never the
 * opposite.
 */
export function isDeepStrictEqual(a: unknown, b: unknown, seen = new Map<object, object>()): boolean {
	if (Object.is(a, b)) return true;
	if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
	if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
	if (seen.get(a) === b) return true;
	seen.set(a, b);

	if (a instanceof Map || a instanceof Set) {
		const other = b as Map<unknown, unknown> | Set<unknown>;
		if (a.size !== other.size) return false;
		for (const [key, value] of a.entries()) {
			if (!other.has(key)) return false;
			if (a instanceof Map && !isDeepStrictEqual(value, (other as Map<unknown, unknown>).get(key), seen)) return false;
		}
		return true;
	}
	if (a instanceof Date) return a.getTime() === (b as Date).getTime();
	if (a instanceof RegExp) return a.toString() === (b as RegExp).toString();

	const keys = Object.keys(a);
	if (keys.length !== Object.keys(b).length) return false;
	return keys.every(key => Object.hasOwn(b, key) &&
		isDeepStrictEqual((a as AnyObject)[key], (b as AnyObject)[key], seen));
}
