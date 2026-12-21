"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var modules_exports = {};
__export(modules_exports, {
  createRequire: () => createRequire,
  normalize: () => normalize,
  readdir: () => readdir
});
module.exports = __toCommonJS(modules_exports);
var import_virtual_bundled_files = __toESM(require("virtual:bundled-files"));
function normalize(path) {
  const parts = [];
  for (const part of path.split("/")) {
    if (part === "..") {
      parts.pop();
    } else if (part && part !== ".") {
      parts.push(part);
    }
  }
  return `/${parts.join("/")}`;
}
function readdir(dir) {
  const prefix = `${normalize(dir)}/`;
  const names = /* @__PURE__ */ new Set();
  for (const path in import_virtual_bundled_files.default) {
    if (path.startsWith(prefix)) names.add(path.slice(prefix.length).split("/")[0]);
  }
  return [...names];
}
const BUNDLED_MODS = /* @__PURE__ */ new Set(["gen9", ...readdir("/data/mods")]);
function withBundledFormats(formatsModule) {
  if (!Array.isArray(formatsModule.Formats)) return formatsModule;
  const Formats = formatsModule.Formats.filter((format) => !format.mod || BUNDLED_MODS.has(format.mod));
  return { ...formatsModule, Formats };
}
const loaded = {};
function load(path) {
  if (!loaded[path]) {
    const loadedModule = import_virtual_bundled_files.default[path];
    loaded[path] = path.startsWith("/config/") ? withBundledFormats(loadedModule) : loadedModule;
  }
  return loaded[path];
}
function createRequire(fromFile) {
  const dir = fromFile.slice(0, fromFile.lastIndexOf("/"));
  const resolve = (id) => {
    const path = normalize(id.startsWith("/") ? id : `${dir}/${id}`);
    for (const candidate of [path, `${path}.ts`, `${path}/index.ts`]) {
      if (candidate in import_virtual_bundled_files.default) return candidate;
    }
    throw Object.assign(new Error(`Cannot find module '${id}': it isn't bundled, see browser/modules.ts`), {
      code: "MODULE_NOT_FOUND"
    });
  };
  return Object.assign((id) => load(resolve(id)), { resolve });
}
//# sourceMappingURL=modules.js.map
