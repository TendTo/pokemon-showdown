export declare function normalize(path: string): string;
/** The names of the bundled files and directories in `dir`. */
export declare function readdir(dir: string): string[];
/** Like Node's `createRequire`, but for the files bundled above. */
export declare function createRequire(fromFile: string): ((id: string) => AnyObject) & {
    resolve: (id: string) => string;
};
