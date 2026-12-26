# Configuration

Open `config/ascensioncores.properties` in your game or server folder. For multiplayer, edit the server’s copy for gameplay and your own client’s copy for inventory dots.

Run `/ascensioncores reload` to refresh the rules and anvil previews. **Also run `/reload` after changing chest stack sizes** so Minecraft rebuilds the loot tables. If the file cannot be read, Armory keeps the previous settings.

## Updating an older configuration

On the first load, Armory replaces old default Ascension Core chances and maximum drop sizes with the new defaults below. Custom values that differ from the old defaults stay in place. If you deliberately used a previous default, restore it after this update. Leave `coreEconomyVersion=2` in the file to keep those changes.

Armory ignores old per-upgrade prices and enchantment limits. Adding or replacing a trait costs one matching core and five levels. The final [Ascendant upgrade](Trait-Synergies.md) costs one Ascension Core and 12 levels. Ordinary enchanting follows Minecraft’s rules.

## Anvil and gear

| Setting | Default | Meaning |
| --- | --- | --- |
| `maxLevel` | 3 | Maximum trait count for new gear, from 1 to 3. Set to 3 to allow the final Ascendant upgrade at an anvil. |
| `showInventoryLevelMarkers` | true | Show trait dots on item icons. Set to `false` on the client and restart to hide them. |
| `playAnvilFeedback` | true | Extra anvil sounds and messages |
| `enableSalvage` | true | Enable [grindstone salvage](Anvil-Mechanics.md#salvage) |
| `salvageRefundPercent` | 0.5 | Cores returned per trait, rounded down. XP refunds stay fixed. |
| `chaosGambleMode` | false | Vary the base strength of Chaos replacements |

With gambling on, each replacement has a 25% chance of the weakest value, a 25% chance to exceed the strongest normal value and a 50% chance to land within the usual range.

## Trait pools

Hold the item and use `/ascensioncores info` to see available IDs. Separate exclusions with commas. Each list starts empty. For example, to remove two choices from future melee rolls, add this line.

```properties
disabledWeaponTraits=venom,wither
```

| Pool | Setting |
| --- | --- |
| Melee | `disabledWeaponTraits` |
| Ranged | `disabledRangedTraits` |
| Armor | `disabledArmorTraits` |
| Tools | `disabledToolTraits` |

Use `enfeeble` to exclude the trait that applies Weakness. An existing `shock` entry still excludes that same trait.

`enableCurseTraits=true` allows [curses](Traits.md#curses) in randomly generated traits. `curseChance=0.10` gives a 10% chance when both normal and cursed traits are available. Anvil choices offer positive traits. Disabling a trait leaves existing rolls intact.

## Loot

Use decimals for chances. For example, `0.25` means 25%. Set minimum and maximum stack sizes between 1 and 64. See [loot and drop rates](Loot-Distribution.md) for eligible locations.

| Setting | Default |
| --- | ---: |
| `mobAscensionCoreDropChancePerEquipment` | 0.0025 |
| `mobChaosCoreDropChance` | 0.004 |
| `mobAscensionCoreMinDrop` / `mobAscensionCoreMaxDrop` | 1 / 1 |
| `chestAscensionCoreChance` | 0.05 |
| `chestAscensionCoreMinDrop` / `chestAscensionCoreMaxDrop` | 1 / 1 |
| `treasureAscensionCoreChance` | 0.20 |
| `treasureAscensionCoreMinDrop` / `treasureAscensionCoreMaxDrop` | 1 / 1 |
| `treasureChaosCoreChance` | 0.10 |
| `randomLootAscensionChance` / `treasureRandomLootAscensionChance` | 0.40 / 0.60 |
| `lootLevelBumpChance` / `treasureLootLevelBumpChance` | 0.35 / 0.50 |

## Integrations

| Setting | Default | Applies to |
| --- | ---: | --- |
| `enableWarbandIntegration` | true | Warband mob bonuses |
| `warbandMinimumDifficulty` | 0.45 | Minimum difficulty for the bonus |
| `warbandAscensionCoreBaseChance` | 0.002 | Flat Ascension bonus |
| `warbandAscensionCoreDifficultyChance` | 0.018 | Multiplied by difficulty squared |
| `warbandSquadRoleAscensionCoreBonus` | 0.004 | Extra chance for squad members |
| `warbandChaosCoreDifficultyChance` | 0.0025 | Leaders only, multiplied by difficulty cubed |
| `enableBetterVanillaMobsIntegration` | true | Enhanced mobs use their own base chances |
| `betterVanillaMobsAscensionCoreDropChance` | 0.03 | First star |
| `betterVanillaMobsAscensionCoreDropChancePerStar` | 0.03 | Each additional star |
| `betterVanillaMobsChaosCoreDropChance` | 0.01 | First star |
| `betterVanillaMobsChaosCoreDropChancePerStar` | 0.01 | Each additional star |
| `enableHostileMobsImproveIntegration` | true | Improved mobs |
| `hostileMobsImproveAscensionCoreChancePerLevel` | 0.002 | Per difficulty level |
| `hostileMobsImproveChaosCoreChancePerLevel` | 0.0005 | Per difficulty level |
