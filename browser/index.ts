/**
 * Browser build entry point (see vite.config.mts)
 *
 * The simulator API of sim/index.ts, without the Node-only libraries it also exports.
 *
 * @license MIT
 */

// The simulator's shared types are ambient (global) declarations, which the emitted .d.ts files
// rely on: `preserve` keeps this reference in index.d.ts so consumers get them too.
// oxlint-disable-next-line typescript/triple-slash-reference -- an import can't bring in global declarations
/// <reference path="../sim/global-types.ts" preserve="true" />

// battle simulation

export { Battle } from '../sim/battle';
export { BattleStream, getPlayerStreams } from '../sim/battle-stream';
export { Pokemon } from '../sim/pokemon';
export { PRNG } from '../sim/prng';
export { Side } from '../sim/side';

// dex API

export { Dex, toID } from '../sim/dex';

// teams API

export { Teams } from '../sim/teams';
export { TeamValidator } from '../sim/team-validator';

// types: re-exported from global-types.ts so they can also be imported by name

type _Mutable<T> = Mutable<T>;
type _DebugOutput = DebugOutput;
type _BattleQueue = BattleQueue;
type _BattleActions = BattleActions;
type _Field = Field;
type _Action = Action;
type _MoveAction = MoveAction;
type _ActionChoice = ActionChoice;
type _ModdedDex = ModdedDex;
type _EffectState = EffectState;
type _PRNGSeed = PRNGSeed;
type _PokemonSources = PokemonSources;
type _ID = ID;
type _IDEntry = IDEntry;
type _PokemonSlot = PokemonSlot;
type _AnyObject = AnyObject;
type _GenderName = GenderName;
type _StatIDExceptHP = StatIDExceptHP;
type _StatID = StatID;
type _StatsExceptHPTable = StatsExceptHPTable;
type _StatsTable = StatsTable;
type _SparseStatsTable = SparseStatsTable;
type _BoostID = BoostID;
type _BoostsTable = BoostsTable;
type _SparseBoostsTable = SparseBoostsTable;
type _Nonstandard = Nonstandard;
type _PokemonSet = PokemonSet;
type _EventInfo = EventInfo;
type _Effect = Effect;
type _CommonHandlers = CommonHandlers;
type _TableGenericTag = TableGenericTag;
type _TableSpeciesTag = TableSpeciesTag;
type _TableTag = TableTag;
type _EffectData = EffectData;
type _ModdedEffectData = ModdedEffectData;
type _EffectType = EffectType;
type _BasicEffect = BasicEffect;
type _Condition = Condition;
type _ActiveMove = ActiveMove;
type _Move = Move;
type _MoveTarget = MoveTarget;
type _Item = Item;
type _Ability = Ability;
type _Species = Species;
type _Format = Format;
type _Nature = Nature;
type _GameType = GameType;
type _SideID = SideID;
type _SpreadMoveTargets = SpreadMoveTargets;
type _SpreadMoveDamage = SpreadMoveDamage;
type _ZMoveOptions = ZMoveOptions;
type _DynamaxOptions = DynamaxOptions;
type _BattleScriptsData = BattleScriptsData;
type _ModdedBattleActions = ModdedBattleActions;
type _ModdedBattleSide = ModdedBattleSide;
type _ModdedBattlePokemon = ModdedBattlePokemon;
type _ModdedBattleQueue = ModdedBattleQueue;
type _ModdedField = ModdedField;
type _ModdedBattleScriptsData = ModdedBattleScriptsData;
type _TypeInfo = TypeInfo;
type _PlayerOptions = PlayerOptions;
type _TranslationString = TranslationString;
type _BasicTextData = BasicTextData;
type _ConditionTextData = ConditionTextData;
type _MoveTextData = MoveTextData;
type _TextFile<T> = TextFile<T>;
type _AbilityText = AbilityText;
type _MoveText = MoveText;
type _ItemText = ItemText;
type _SpeciesText = SpeciesText;
type _DefaultText = DefaultText;
type _TagText = TagText;
type _ResolvedText<T extends BasicTextData> = ResolvedText<T>;
type _ResolvedAbilityText = ResolvedAbilityText;
type _ResolvedItemText = ResolvedItemText;
type _ResolvedMoveText = ResolvedMoveText;
type _ResolvedNameText = ResolvedNameText;
type _ResolvedTagText = ResolvedTagText;
type _ResolvedSpeciesText = ResolvedSpeciesText;
import _TierTypes = TierTypes;
import _RandomTeamsTypes = RandomTeamsTypes;

export type {
	_Mutable as Mutable,
	_DebugOutput as DebugOutput,
	_BattleQueue as BattleQueue,
	_BattleActions as BattleActions,
	_Field as Field,
	_Action as Action,
	_MoveAction as MoveAction,
	_ActionChoice as ActionChoice,
	_ModdedDex as ModdedDex,
	_EffectState as EffectState,
	_PRNGSeed as PRNGSeed,
	_PokemonSources as PokemonSources,
	_ID as ID,
	_IDEntry as IDEntry,
	_PokemonSlot as PokemonSlot,
	_AnyObject as AnyObject,
	_GenderName as GenderName,
	_StatIDExceptHP as StatIDExceptHP,
	_StatID as StatID,
	_StatsExceptHPTable as StatsExceptHPTable,
	_StatsTable as StatsTable,
	_SparseStatsTable as SparseStatsTable,
	_BoostID as BoostID,
	_BoostsTable as BoostsTable,
	_SparseBoostsTable as SparseBoostsTable,
	_Nonstandard as Nonstandard,
	_PokemonSet as PokemonSet,
	_EventInfo as EventInfo,
	_Effect as Effect,
	_CommonHandlers as CommonHandlers,
	_TableGenericTag as TableGenericTag,
	_TableSpeciesTag as TableSpeciesTag,
	_TableTag as TableTag,
	_EffectData as EffectData,
	_ModdedEffectData as ModdedEffectData,
	_EffectType as EffectType,
	_BasicEffect as BasicEffect,
	_Condition as Condition,
	_ActiveMove as ActiveMove,
	_Move as Move,
	_MoveTarget as MoveTarget,
	_Item as Item,
	_Ability as Ability,
	_Species as Species,
	_Format as Format,
	_Nature as Nature,
	_GameType as GameType,
	_SideID as SideID,
	_SpreadMoveTargets as SpreadMoveTargets,
	_SpreadMoveDamage as SpreadMoveDamage,
	_ZMoveOptions as ZMoveOptions,
	_DynamaxOptions as DynamaxOptions,
	_BattleScriptsData as BattleScriptsData,
	_ModdedBattleActions as ModdedBattleActions,
	_ModdedBattleSide as ModdedBattleSide,
	_ModdedBattlePokemon as ModdedBattlePokemon,
	_ModdedBattleQueue as ModdedBattleQueue,
	_ModdedField as ModdedField,
	_ModdedBattleScriptsData as ModdedBattleScriptsData,
	_TypeInfo as TypeInfo,
	_PlayerOptions as PlayerOptions,
	_TranslationString as TranslationString,
	_BasicTextData as BasicTextData,
	_ConditionTextData as ConditionTextData,
	_MoveTextData as MoveTextData,
	_TextFile as TextFile,
	_AbilityText as AbilityText,
	_MoveText as MoveText,
	_ItemText as ItemText,
	_SpeciesText as SpeciesText,
	_DefaultText as DefaultText,
	_TagText as TagText,
	_ResolvedText as ResolvedText,
	_ResolvedAbilityText as ResolvedAbilityText,
	_ResolvedItemText as ResolvedItemText,
	_ResolvedMoveText as ResolvedMoveText,
	_ResolvedNameText as ResolvedNameText,
	_ResolvedTagText as ResolvedTagText,
	_ResolvedSpeciesText as ResolvedSpeciesText,
	_TierTypes as TierTypes,
	_RandomTeamsTypes as RandomTeamsTypes,
};
