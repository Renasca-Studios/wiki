# Configuration

Config file: `config/warband.properties`. Changes take effect on world reload or server restart.

## Profiles

| Key | Notes |
|-----|-------|
| `configProfile=CUSTOM` | Respects all explicit values. |
| `VANILLA_PLUS` | Grounded AI/difficulty tuning. Also accepts `vanilla+`, `vanilla-plus`, and legacy `SOFT`. Disables more RPG-facing systems by default. |
| `FANTASY` | Full Warband faction/bounty/boss experience. Also accepts `RPG`, `BALANCED`, and `BRUTAL`. |

## Regional difficulty

| Key | Purpose |
|-----|---------|
| `difficultyMode` | `REGIONAL` or `DISTANCE`. |
| `regionalSampleRadiusChunks` | How far around players regional pressure samples. |
| `regionalBlendRate` | Base rate at which a cell moves toward current player pressure. Default `0.20`. |
| `regionalAccelerationPerSample` / `regionalAccelerationMax` | Faster learning for sustained pressure. Defaults `0.03` / `0.25`. |
| `regionalIncreaseDelaySeconds` | Sustained pressure required before a cell can rise. Default `0` (rises on the next sample). |
| `regionalDecayDelaySeconds` | Grace period before a cell decays after pressure leaves. |
| `regionalDecayRate` | Per-sample decay once decay starts. |
| `regionalPlayerBonus` | Extra regional target per additional nearby player. |
| `safeRadius` | Fully vanilla radius around overworld spawn. Honored in REGIONAL and DISTANCE modes. |
| `regionalSpawnRampBlocks` | REGIONAL-only ramp distance after `safeRadius`. **Default changed 32 -> 256 in 1.4.0.** At 32 the world went from fully calm to fully hostile within a short walk, which read as a difficulty cliff. Existing config files keep their own value, so raise this by hand to get the smoother curve. |
| `overworldDepthDifficultyEnabled` | Adds cave pressure in the Overworld below `overworldDepthStartY`. |
| `overworldDepthStartY` / `overworldDepthMaxY` / `overworldDepthBonusMax` | Depth ramp: starts at the first Y, reaches max bonus at the second Y. |

## Multiplayer

| Key | Purpose |
|-----|---------|
| `multiplayerFeaturesEnabled` | Enables threat memory, area smart budgets, shared intel, and death mercy. |
| `multiplayerSmartMobsPerExtraPlayer` | Extra tactical-AI budget per additional nearby active player. |
| `multiplayerEncounterBonusPerExtraPlayer` | Encounter enhancement multiplier per extra player. |
| `multiplayerDeathMercySeconds` | Duration of local pressure reduction after a player death. |
| `multiplayerDeathMercyRadius` | Radius of that mercy area. |
| `multiplayerDeathMercyStrength` | How strongly death mercy lowers encounter pressure. |
| `multiplayerDogpilePenalty` | Threat-score penalty per squadmate already targeting the same player. |

## Siege and anti-cheese *(1.4.0)*

| Key | Purpose |
|-----|---------|
| `siegeMiningEnabled` | Diggers break through walls to reach a target they cannot path to. Default `true`. |
| `siegeMiningDeferToOtherMods` | Stands siege mining down when a mod dedicated to mob block manipulation is installed - currently [Zombie Break & Build](Compatibility.md). Default `true`; set `false` to run both. |
| `siegeMiningPermanent` | If `true`, mined blocks stay gone. Default `false` - a breach exists to force the fight, not to permanently eat a base you added this mod to. |
| `siegeMiningRestoreSeconds` | How long before a non-permanent breach reseals. Default `90`. |
| `siegeMiningBlockTag` | Block tag a siege is allowed to break. Default `warband:siege_breakable` - dirt, wood, cobble, glass, wool. Obsidian, deepslate, metal blocks, containers and beds are deliberately absent, so reinforcing a wall works. |
| `creeperBreachEnabled` | A creeper that cannot reach you detonates on the wall in between. Default `true`. **The only feature that causes permanent damage** - the blast is an ordinary vanilla explosion, so no restore covers it. |
| `climbableBlocksEnabled` | Mobs climb ladders and vines. Default `true`. |
| `doorOpeningEnabled` | Illagers, piglins and drowned open wooden doors and shut them behind. Default `true`. Wooden only - iron doors are not openable, as in vanilla. |
| `explosionAvoidanceEnabled` | Mobs scatter from swelling creepers, lit TNT and wardens. Default `true`. |
| `vehicleEscapeEnabled` | Mobs break out of boats and minecarts. Default `true`, not difficulty-gated. |

## Audio cues *(1.4.0)*

| Key | Purpose |
|-----|---------|
| `tacticalBarksEnabled` | Mobs sound off when committing to a tactic (advance, circle, withdraw, rally, lunge, search), in their own species voice. Default `true`. |
| `perceptionCuesEnabled` | Mobs react audibly when they half-notice a concealed player, and give an all-clear once they lose the trail. Default `true`. This is what makes crouch/darkness stealth perceptible. |

## Ranged and projectile tuning *(1.4.0)*

| Key | Purpose |
|-----|---------|
| `rangedTuningEnabled` | Skeleton shot cadence and accuracy scale with Warband difficulty rather than only the world difficulty setting. Default `true`. Pillager crossbows are unchanged. |
| `rangedAccuracyBonusMax` | Maximum share of vanilla arrow spread removed at difficulty 1.0. Default `0.50`. |
| `rangedCadenceBonusMax` | Maximum share of vanilla shot interval removed at difficulty 1.0. Default `0.35`. |
| `ghastVolleyEnabled` | Ghasts fire short spread volleys instead of single fireballs. Default `true`. |
| `blazeFireballVariationEnabled` | Blazes vary fireball timing and spread. Default `true`. |

## Modded mob support *(1.4.0)*

| Key | Purpose |
|-----|---------|
| `customMobPools` | Opts modded mobs into Warband behaviour pools so they gain the matching tactics and roles, and squad up with their vanilla counterparts. Format: pools separated by `;`, entity ids by `,`, with `>` between a pool and its ids (entity ids already contain `:`). Example: `ZOMBIE_FAMILY>examplemod:armored_zombie;SPIDER>examplemod:giant_spider`. |

Pool names: `SPIDER`, `CAVE_SPIDER`, `ABSTRACT_SKELETON`, `STRAY`, `BOGGED`, `RANGED_ATTACK`, `ZOMBIE_FAMILY`, `CREEPER`, `ENDERMAN`, `ABSTRACT_PIGLIN`, `BLAZE`, `WITCH`, `SLIME_FAMILY`, `HOGLIN_FAMILY`, `ILLAGER_LIKE`, `PHANTOM`, `GUARDIAN`, `SHULKER`, `GHAST`, `RAVAGER`, `WARDEN`.

Modded mobs that already extend the matching vanilla class are picked up automatically and need no entry. Find an entity id with `/data get entity @e[limit=1,sort=nearest] id`.

Illager mods are handled separately, through entity-type tags — see [Compatibility](Compatibility.md#adding-another-illager-mod-yourself).

## Translation *(1.4.1)*

Every name, title and message Warband shows is a translatable component carrying English as its fallback. Nothing needs configuring: with no language file you get English exactly as before, and a resource pack can replace any of it.

Keys live under `warband.`:

| Prefix | Covers |
|---|---|
| `warband.rank.*` | The illager rank ladder — Pillager, Enforcer, Crossbowman, Deadeye, Sergeant, Captain, Warmarshal, Raider, Standard |
| `warband.role.<namespace>.<path>` | Titles for modded illagers, keyed by entity id |
| `warband.faction.*` | The five faction names |
| `warband.title.*` | Bounty Hunter, Crusade Captain, Rival Scout, Rival Skirmisher |
| `warband.scar.*` | Nemesis scar labels and boasts |
| `warband.name.*` | The patterns that join the pieces, e.g. `warband.name.with_faction` is `"%1$s %2$s of the %3$s"` |
| `warband.taunt.*`, `warband.intel.*`, `warband.faction.*` | Bounty hunter taunts, `/warband intel`, faction messages |

Because word order lives in the `warband.name.*` patterns rather than in the code, a language that orders a name differently can say so. Personal names (Arvek, Borran, …) are not translated.

The full key list is `assets/warband/lang/en_us.json` inside the jar. `/warband` diagnostic output is deliberately left in English, since its labels match the debug log.

## Tactics and debug

| Key | Purpose |
|-----|---------|
| `disabledTactics` | Comma-separated tactic names to suppress, e.g. `SPIDER_WEB,ENDERMAN_DISRUPT`. |
| `debugTacticLogs` | Logs each Warband tactic execution. Useful for balance testing, noisy on busy servers. |
| `extendedMobTacticsEnabled` | Enables guardian, shulker, ghast, cave spider, ravager, and warden tactics. |
| `temporaryTacticBlocks` | Allows temporary cobweb/ice placement. |
| `seekShelterEnabled` | Predictive sun shelter for sun-sensitive undead at dawn. Default `true`. |
| `spawnerDifficultyFloor` | Minimum difficulty (0.0–1.0) for spawner, trial spawner, and summoned mobs. Default `0.45`. Set to `0` to restore vanilla behavior. |
| `naturalJockeysEnabled` | Smart skeletons mount spiders; smart baby zombies mount chickens, out of combat. Default `true`. |
| `naturalJockeyMinDifficulty` | Difficulty required before a mob is smart enough to form a jockey. Default `0.35`. |

## Illager War

| Key | Purpose |
|-----|---------|
| `illagerFactionsEnabled` | Enables faction identity, ranks, and faction data. |
| `illagerDoctrineEnabled` | Enables faction doctrine behavior in normal combat. |
| `illagerGrudgesEnabled` | Enables survivor grudges, revenge patrols, heat, and bounty hunters. |
| `illagerRivalriesEnabled` | Allows rival factions to intercept revenge patrols. |
| `illagerRaidDoctrineEnabled` | Enables doctrine behavior during raids. |
| `illagerFactionBannersEnabled` | Gives faction banner visuals where applicable. |
| `illagerRoleGearEnabled` | Enables faction/role loadouts. |
| `illagerBountyHuntersEnabled` | Enables bounty hunter spawns from faction heat. |
| `illagerStrongholdsEnabled` | Enables mansion/outpost/camp/seat garrison treatment. |
| `mansionGarrisonFloor` | Minimum difficulty for faction seats. |
| `outpostGarrisonFloor` | Minimum difficulty for faction camps. |
| `warmarshalHealthBonus` / `warmarshalDamageBonus` | Warmarshal boss stat multipliers. |
| `raidPredationEnabled` | Active raiders pillage every animal in range once village defenders are down. Default `true`. |
| `raidFinaleBountyEnabled` | High-ominous raids summon a faction bounty hunter on the final wave. Default `true`. |
| `raidRivalInterceptEnabled` | Medium-or-higher ominous raids can attract a rival faction patrol that attacks the raiders. Default `true`. |

## Other major groups

The file also exposes squad size and spawn chances, stat bonuses, encounter pacing, role visuals/cues, anti-farm thresholds, XP scaling, boss abilities, enderman arrow provoke, and goat horn behavior.

## Bosses

| Key | Purpose |
|-----|---------|
| `witherAbilitiesEnabled` | Toggle Warband phase abilities for the Wither. Default `true`. |
| `enderDragonAbilitiesEnabled` | Toggle Warband phase abilities for the Ender Dragon. Default `true`. Auto-suppressed if [True Ending](https://modrinth.com/mod/true-ending) is loaded as either the Fabric mod or the datapack. |

The legacy `bossAbilitiesEnabled` key (single toggle for both bosses) is still read for back-compat — its value seeds the default for both new keys when they are absent.

## Hot reload

Run `/warband reload` (op-only) to re-read `config/warband.properties` without restarting the server.
