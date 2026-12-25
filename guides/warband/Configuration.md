# Configuration

Edit `config/warband.properties` on the server or in your singleplayer instance. Run `/warband reload` with Game Master permission. If the file can't be read or contains a non-finite number such as `NaN`, Warband keeps the last working settings. Check the log for the affected key.

## Profiles

Choose a single `configProfile` value. Use `CUSTOM` if you want individual values to take priority.

| Profile | Effect |
| --- | --- |
| `CUSTOM` | Default. Uses the individual settings in the file. |
| `VANILLA_PLUS` | Fewer tactical mobs and smaller bonuses. Disables grudges, rivalries, bounty hunters, temporary blocks, boss abilities and horn commands. |
| `FANTASY` | Sets squad, combat, multiplayer and anti-farm values. Check separate feature switches if you've changed profiles. |

Older configs can use `SOFT` for `VANILLA_PLUS`. `RPG`, `BALANCED` and `BRUTAL` all select `FANTASY`.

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
| `safeRadius` | Default 96 blocks around Overworld spawn. Encounter-specific minimums still apply. |
| `regionalSpawnRampBlocks` | Distance after the safe radius to reach full regional pressure. Default 256 blocks. |
| `overworldDepthDifficultyEnabled` | Adds cave pressure in the Overworld below `overworldDepthStartY`. |
| `overworldDepthStartY` / `overworldDepthMaxY` / `overworldDepthBonusMax` | Depth ramp: starts at the first Y, reaches max bonus at the second Y. |

## Multiplayer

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

See [Siege and repairs](Siege-and-Repairs.md) for repair timing, player edits and the `minecraft:mob_griefing` rule.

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

| Setting | Default behavior |
| --- | --- |
| `perceptionCuesEnabled=true` | Private sounds and particles when a mob searches for you or spots you |
| `tacticalBarksEnabled=true` | Shared mob sounds for tactical actions |

## Ranged and projectile tuning

| Key | Purpose |
|-----|---------|
| `rangedTuningEnabled` | Skeleton shot timing and accuracy scale with Warband difficulty. Default `true`. Pillager crossbows are unchanged. |
| `rangedAccuracyBonusMax` | Maximum share of vanilla arrow spread removed at difficulty 1.0. Default `0.50`. |
| `rangedCadenceBonusMax` | Maximum share of vanilla shot interval removed at difficulty 1.0. Default `0.35`. |
| `ghastVolleyEnabled` | Ghasts can add a spread to a normal fireball. Default `true`. |
| `blazeFireballVariationEnabled` | Blazes can add one spread per charged burst. Default `true`. |

## Modded mob support

Many mobs that extend a matching vanilla class inherit its tactics automatically. To add a different mob, set `customMobPools` to the pool name, `>` and the entity ID. Separate IDs within a pool with commas and pools with a semicolon.

```properties
customMobPools=ZOMBIE_FAMILY>examplemod:armored_zombie;SPIDER>examplemod:giant_spider
```

The available pools are `SPIDER`, `CAVE_SPIDER`, `ABSTRACT_SKELETON`, `STRAY`, `BOGGED`, `RANGED_ATTACK`, `ZOMBIE_FAMILY`, `CREEPER`, `ENDERMAN`, `ABSTRACT_PIGLIN`, `BLAZE`, `WITCH`, `SLIME_FAMILY`, `HOGLIN_FAMILY`, `ILLAGER_LIKE`, `PHANTOM`, `GUARDIAN`, `SHULKER`, `GHAST`, `RAVAGER`, `WARDEN`.

Illager mods are handled separately, through entity-type tags. See [Compatibility](Compatibility.md#adding-another-illager-mod-yourself).

## Translation

Warband ships English and Spanish (Spain) for raid warnings, faction reports and command replies. Clients without the language files see English. A resource pack can override `assets/warband/lang/en_us.json` or `es_es.json`. Keep numbered placeholders such as `%1$s` when translating names and messages.

## Tactics and debug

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

`goatHornCommandEnabled` toggles [goat horn effects](Iron-Golems.md). The file also covers squad size, stat bonuses, encounter pacing, anti-farm thresholds and XP scaling.

## Bosses

| Key | Purpose |
|-----|---------|
| `witherAbilitiesEnabled` | Toggle Warband phase abilities for the Wither. Default `true`. |
| `enderDragonAbilitiesEnabled` | Toggle Warband phase abilities for the Ender Dragon. Default `true`. Auto-suppressed if [True Ending](https://modrinth.com/mod/true-ending) is loaded as either the Fabric mod or the datapack. |

If the new keys are absent, Warband uses the old `bossAbilitiesEnabled` value as the default for both.
