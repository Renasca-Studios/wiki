# Configuration

Open `config/ascensioncores.properties` in your game or server folder. On multiplayer servers, edit gameplay rules on the server. To hide the colored inventory corners, set `showInventoryLevelMarkers=false` in your own client file and restart the client.

An operator can run `/ascensioncores reload` to refresh server rules, prices and open anvil previews. **Also run `/reload` after changing chest stack sizes** so Minecraft rebuilds the loot tables. If the file cannot be read, Armory keeps the previous settings.

## Anvil and gear

| Setting | Default | Meaning |
| --- | --- | --- |
| `maxLevel` | 5 | Highest tier, from 1 to 5 |
| `upgradeCoreCostLevel1` through `upgradeCoreCostLevel5` | 1, 4, 16, 32, 64 | Cores per step, from 1 to 64 |
| `upgradeXpCostLevel1` through `upgradeXpCostLevel5` | 2, 4, 6, 8, 10 | XP levels per step, from 0 to 1,000 |
| `showInventoryLevelMarkers` | true | Local tier indicators |
| `playAnvilFeedback` | true | Extra anvil sounds and messages |
| `enableEnchantmentSlots` | true | One non-curse enchantment slot per tier |
| `enableSalvage` | true | Allow grindstone salvage for cores and fixed XP points |
| `salvageRefundPercent` | 0.5 | Fraction of cumulative core price returned, rounded down and capped at 64 cores |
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

`enableCurseTraits=true` allows [curses](Traits.md#curses) in randomly generated traits. `curseChance=0.10` gives a 10% chance when both normal and cursed traits are available. Anvil choices offer positive traits. Disabling a trait leaves existing rolls intact.

## Loot

Use decimals for chances. For example, `0.25` means 25%. Set minimum and maximum stack sizes between 1 and 64. See [loot and drop rates](Loot-Distribution.md) for eligible locations.

| Setting | Default |
| --- | ---: |
| `mobAscensionCoreDropChancePerEquipment` | 0.015 |
| `mobChaosCoreDropChance` | 0.004 |
| `mobAscensionCoreMinDrop` / `mobAscensionCoreMaxDrop` | 1 / 2 |
| `chestAscensionCoreChance` | 0.25 |
| `chestAscensionCoreMinDrop` / `chestAscensionCoreMaxDrop` | 1 / 2 |
| `treasureAscensionCoreChance` | 0.50 |
| `treasureAscensionCoreMinDrop` / `treasureAscensionCoreMaxDrop` | 1 / 4 |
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
