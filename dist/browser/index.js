"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var browser_exports = {};
__export(browser_exports, {
  Battle: () => import_battle.Battle,
  BattleStream: () => import_battle_stream.BattleStream,
  Dex: () => import_dex.Dex,
  PRNG: () => import_prng.PRNG,
  Pokemon: () => import_pokemon.Pokemon,
  Side: () => import_side.Side,
  TeamValidator: () => import_team_validator.TeamValidator,
  Teams: () => import_teams.Teams,
  getPlayerStreams: () => import_battle_stream.getPlayerStreams,
  toID: () => import_dex.toID
});
module.exports = __toCommonJS(browser_exports);
var import_battle = require("../sim/battle");
var import_battle_stream = require("../sim/battle-stream");
var import_pokemon = require("../sim/pokemon");
var import_prng = require("../sim/prng");
var import_side = require("../sim/side");
var import_dex = require("../sim/dex");
var import_teams = require("../sim/teams");
var import_team_validator = require("../sim/team-validator");
/**
 * Browser build entry point (see vite.config.mts)
 *
 * The simulator API of sim/index.ts, without the Node-only libraries it also exports.
 *
 * @license MIT
 */
//# sourceMappingURL=index.js.map
