/**
 * Replaces Node's `util` in the browser build (see vite.config.mts).
 */
/**
 * A stricter-than-needed stand-in for Node's `util.isDeepStrictEqual`: it may report equal values
 * as different (the simulator only uses it to share identical species between mods), never the
 * opposite.
 */
export declare function isDeepStrictEqual(a: unknown, b: unknown, seen?: Map<object, object>): boolean;
