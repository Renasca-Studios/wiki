# Configuration

With the optional [Mod Menu](https://modrinth.com/mod/modmenu) and [YetAnotherConfigLib](https://modrinth.com/mod/yacl) installed, you can change Warband's local settings under **Mods > Warband > Configure**. Save your changes, then reopen your local world to apply them. The file steps below also apply to servers.

1. Open `config/warband.properties` on the server, or in your own instance for singleplayer.
2. Change the setting and save the file.
3. Run `/warband reload` with Game Master permission.

If nothing changes, check the log for the affected key. Warband keeps the last working settings when the file can't be read or contains a non-finite number such as `NaN`.

## Profiles

Set `configProfile` to one of these values. Stay on `CUSTOM` if you want your individual settings to take priority. For a lighter version of the mod, choose `VANILLA_PLUS`.

| Profile | Effect |
| --- | --- |
| `CUSTOM` | Default. Uses the individual settings in the file. |
| `VANILLA_PLUS` | Fewer tactical mobs and smaller bonuses. Disables grudges, rivalries, bounty hunters, temporary blocks, boss abilities and horn commands. |
| `FANTASY` | Sets squad, combat, multiplayer and anti-farm values. Check separate feature switches if you've changed profiles. |

Names from older configs still work. `SOFT` selects `VANILLA_PLUS`, while `RPG`, `BALANCED` and `BRUTAL` all select `FANTASY`.

## Regional difficulty

These settings control how quickly an area becomes dangerous, how it calms down and how much caves add. [Difficulty](Difficulty.md) explains what players will notice.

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
| `safeRadius` | Default 96 blocks around Overworld spawn. Encounter-specific minimums still apply. |
| `regionalSpawnRampBlocks` | Distance after the safe radius to reach full regional pressure. Default 256 blocks. |
| `overworldDepthDifficultyEnabled` | Adds cave pressure in the Overworld below `overworldDepthStartY`. |
| `overworldDepthStartY` / `overworldDepthMaxY` / `overworldDepthBonusMax` | Depth ramp: starts at the first Y, reaches max bonus at the second Y. |

## Multiplayer

Use these to adjust how fights grow with a group and how much relief follows a death. [Playing together](Multiplayer.md) covers the default behavior.

| Key | Purpose |
|-----|---------|
| `maxSmartMobsPerPlayer` | Local limit for tactical mobs before counting extra players. Default 24. |
| `multiplayerFeaturesEnabled` | Enables threat memory, area smart budgets, shared intel, and death mercy. |
| `multiplayerSmartMobsPerExtraPlayer` | Extra tactical-AI budget per additional nearby active player. |
| `multiplayerEncounterBonusPerExtraPlayer` | Encounter enhancement multiplier per extra player. |
| `multiplayerDeathMercySeconds` | Duration of local pressure reduction after a player death. |
| `multiplayerDeathMercyRadius` | Radius of that mercy area. |
| `multiplayerDeathMercyStrength` | How strongly death mercy lowers encounter pressure. |
| `multiplayerDogpilePenalty` | Threat-score penalty per squadmate already targeting the same player. |

## Siege and obstacles

To protect builds, start with `siegeMiningEnabled` and `creeperBreachEnabled`. [Siege and repairs](Siege-and-Repairs.md) covers repair timing, player edits and the `minecraft:mob_griefing` rule.

| Key | Purpose |
|-----|---------|
| `siegeMiningEnabled` | Diggers break through walls to reach a target they cannot path to. Default `true`. |
| `siegeMiningDeferToOtherMods` | Lets [Zombie Break & Build](Compatibility.md) handle mining. Default `true`. |
| `siegeMiningPermanent` | Leave future mined openings unrepaired. Default `false`. |
| `siegeMiningRestoreSeconds` | How long to wait before trying a repair. Default 90 seconds. |
| `siegeMiningBlockTag` | Default `warband:siege_breakable`. Includes wool stairs and slabs. |
| `creeperBreachEnabled` | Let trapped creepers deliberately blow a hole in a wall. Default `true`. Vanilla explosions still work when this is off. |
| `climbableBlocksEnabled` | Mobs climb ladders and vines. Default `true`. |
| `doorOpeningEnabled` | Illagers, piglins and drowned open wooden doors and shut them behind. Default `true`. Iron doors stay shut. |
| `explosionAvoidanceEnabled` | Mobs scatter from swelling creepers, lit TNT and wardens. Default `true`. |
| `vehicleEscapeEnabled` | Mobs can leave stationary boats and minecarts. Default `true`. |

## Alerts and sound

Both kinds of cue are on by default. Set either one to `false` to turn it off. See [what the alerts mean](Universal-Behaviors.md#what-the-alerts-mean).

| Setting | Default behavior |
| --- | --- |
| `perceptionCuesEnabled=true` | Private sounds and particles when a mob searches for you or spots you |
| `tacticalBarksEnabled=true` | Shared mob sounds for tactical actions |

## Ranged and projectile tuning

If skeletons feel too accurate or shoot too fast, lower the two maximum bonuses or turn off `rangedTuningEnabled`. Ghast and blaze spreads have separate switches.

| Key | Purpose |
|-----|---------|
| `rangedTuningEnabled` | Skeleton shot timing and accuracy scale with Warband difficulty. Default `true`. Pillager crossbows are unchanged. |
| `rangedAccuracyBonusMax` | Maximum share of vanilla arrow spread removed at difficulty 1.0. Default `0.50`. |
| `rangedCadenceBonusMax` | Maximum share of vanilla shot interval removed at difficulty 1.0. Default `0.35`. |
| `ghastVolleyEnabled` | Ghasts can add a spread to a normal fireball. Default `true`. |
| `blazeFireballVariationEnabled` | Blazes can add one spread per charged burst. Default `true`. |

## Modded mob support

Many modded mobs need no setup because they extend a vanilla class and inherit its tactics. For any other mob, assign it to a pool with `customMobPools`.

1. Write the pool name, then `>`, then the entity ID.
2. Use commas between IDs in the same pool.
3. Use a semicolon between pools.

```properties
customMobPools=ZOMBIE_FAMILY>examplemod:armored_zombie;SPIDER>examplemod:giant_spider
```

The available pools are `SPIDER`, `CAVE_SPIDER`, `ABSTRACT_SKELETON`, `STRAY`, `BOGGED`, `RANGED_ATTACK`, `ZOMBIE_FAMILY`, `CREEPER`, `ENDERMAN`, `ABSTRACT_PIGLIN`, `BLAZE`, `WITCH`, `SLIME_FAMILY`, `HOGLIN_FAMILY`, `ILLAGER_LIKE`, `PHANTOM`, `GUARDIAN`, `SHULKER`, `GHAST`, `RAVAGER`, `WARDEN`.

Illager mods use entity type tags in a datapack. Follow the steps in [Compatibility](Compatibility.md#adding-another-illager-mod-yourself).

## Translation

Raid warnings, faction reports and command replies come in English and Spanish (Spain). Clients without the language files see English.

To change the wording, override `assets/warband/lang/en_us.json` or `es_es.json` in a resource pack. Keep numbered placeholders such as `%1$s` in translated names and messages.

## Tactics and debug

To remove one behavior you dislike, add its name to `disabledTactics`. The other switches here cover wider groups of behavior.

| Key | Purpose |
|-----|---------|
| `disabledTactics` | Comma-separated tactic names to suppress, e.g. `SPIDER_WEB,ENDERMAN_DISRUPT`. |
| `debugTacticLogs` | Logs every tactic. Turn this off after troubleshooting to keep busy server logs readable. |
| `extendedMobTacticsEnabled` | Enables guardian, shulker, ghast, cave spider, ravager, and warden tactics. |
| `temporaryTacticBlocks` | Allows temporary webs, ice, pillars and Enderman obstructions. |
| `seekShelterEnabled` | Predictive sun shelter for sun-sensitive undead at dawn. Default `true`. |
| `spawnerDifficultyFloor` | Minimum difficulty (0.0–1.0) for spawner, trial spawner, and summoned mobs. Default `0.45`. Set to `0` to remove this minimum. |
| `naturalJockeysEnabled` | Out of combat, skeletons can mount spiders and baby zombies can mount chickens. Default `true`. |
| `naturalJockeyMinDifficulty` | Difficulty required before a mob is smart enough to form a jockey. Default `0.35`. |

## Illager War

Factions, grudges, bounty hunters, strongholds and raid changes can each be switched separately. Read [The Illager War](Illager-War.md) to see how they play out.

| Key | Purpose |
|-----|---------|
| `illagerFactionsEnabled` | Enables faction identity, ranks, and faction data. |
| `illagerDoctrineEnabled` | Enables faction doctrine behavior in normal combat. |
| `illagerGrudgesEnabled` | Enables survivor grudges, revenge patrols, heat, and bounty hunters. |
| `illagerRivalriesEnabled` | Allows rival factions to intercept revenge patrols. |
| `illagerRaidDoctrineEnabled` | Enables doctrine behavior during raids. |
| `illagerFactionBannersEnabled` | Gives faction banner visuals where applicable. |
| `illagerRoleGearEnabled` | Enables faction/role loadouts. |
| `illagerHeatGraceSeconds` | Seconds before heat starts falling after a gain. Default 300. |
| `illagerHeatDecaySeconds` | Seconds online per point of heat lost after the grace period. Default 60. |
| `illagerBountyHuntersEnabled` | Enables bounty hunter spawns from faction heat. |
| `illagerStrongholdsEnabled` | Enables mansion/outpost/camp/seat garrison treatment. |
| `mansionGarrisonFloor` | Minimum difficulty for faction seats. |
| `outpostGarrisonFloor` | Minimum difficulty for faction camps. |
| `warmarshalHealthBonus` / `warmarshalDamageBonus` | Warmarshal boss stat multipliers. |
| `raidPredationEnabled` | Active raiders pillage every animal in range once village defenders are down. Default `true`. |
| `raidFinaleBountyEnabled` | High-ominous raids summon a faction bounty hunter on the final wave. Default `true`. |
| `raidRivalInterceptEnabled` | Medium-or-higher ominous raids can attract a rival faction patrol that attacks the raiders. Default `true`. |

## Other settings

- `snowyVillageGolems` defaults to `true` and places two snow golems instead of the initial iron golem in newly generated villages where snow falls.
- `snowGolemIceBalls` defaults to `true` and lets snow golems throw Ice Balls.
- `snowGolemHealth` defaults to `8` and sets the starting health of snow golems in HP.
- `snowGolemSlownessTicks` defaults to `40` and sets how long Slowness II lasts in ticks. Set it to `0` to disable the slow.

Use `goatHornCommandEnabled` to turn [goat horn effects](Iron-Golems.md#goat-horns) on or off. You'll also find squad size, stat bonuses, encounter pacing, anti-farm thresholds and XP scaling in the file.

## Bosses

Each boss has its own switch. See [Bosses](Bosses.md) for the attacks these settings control.

| Key | Purpose |
|-----|---------|
| `witherExplosionImmunityEnabled` | Makes the Wither immune to explosion damage. Works independently of the special attack settings. Default `true`. |
| `enderDragonExplosionImmunityEnabled` | Makes the Ender Dragon immune to explosion damage, including from destroyed healing crystals. Works independently of the special attack settings. Default `true`. |
| `witherAbilitiesEnabled` | Toggle Warband phase abilities for the Wither. Default `true`. |
| `enderDragonAbilitiesEnabled` | Toggle Warband phase abilities for the Ender Dragon. Default `true`. Auto-suppressed if [True Ending](https://modrinth.com/mod/true-ending) is loaded as either the Fabric mod or the datapack. |

An older config may only have `bossAbilitiesEnabled`. Warband uses its value as the default for both bosses when the new keys are absent.
