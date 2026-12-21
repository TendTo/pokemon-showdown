/**
 * Replaces the lib/index.ts barrel in the browser build (see vite.config.mts): besides these, it
 * exports Node-only modules (FS, Net, ProcessManager...) that the simulator doesn't need.
 */
export * as Streams from '../../lib/streams';
export * as Utils from '../../lib/utils';
