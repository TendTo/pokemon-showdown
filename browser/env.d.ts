/** The files bundled for the simulator to load, keyed by path; see `bundledFiles` in vite.config.mts. */
declare module 'virtual:bundled-files' {
	const modules: { [path: string]: AnyObject };
	export default modules;
}
