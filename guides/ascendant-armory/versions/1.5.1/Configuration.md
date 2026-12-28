# Configuration

All settings live in `config/ascensioncores.properties` in your game or server folder. On a multiplayer server, gameplay rules come from the server’s copy.

- **To apply server rules or prices**, run `/ascensioncores reload` as an operator. Open anvil previews refresh too.
- **To apply chest stack sizes**, also run `/reload` so Minecraft rebuilds the loot tables.
- **To hide the colored inventory corners**, set `showInventoryLevelMarkers=false` in your own client file and restart the client.

If the file cannot be read, Armory keeps the previous settings.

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

### Chaos gambling odds

With `chaosGambleMode=true`, each replacement rolls its base strength.

- 25% chance of the weakest value
- 50% chance to land within the usual range
- 25% chance to exceed the strongest normal value

## Trait pools

To stop a trait from appearing in future rolls, add its ID to the list for that gear type. Traits already on gear stay there.

| Pool | Setting |
| --- | --- |
| Melee | `disabledWeaponTraits` |
| Ranged | `disabledRangedTraits` |
| Armor | `disabledArmorTraits` |
| Tools | `disabledToolTraits` |

Every list starts empty. Hold an item and run `/ascensioncores info` to see its available IDs, then separate them with commas. This line removes two choices from future melee rolls.

```properties
disabledWeaponTraits=venom,wither
```

### Curse chance

`enableCurseTraits=true` allows [curses](Traits.md#curses) in randomly generated traits. `curseChance=0.10` gives a 10% chance when both normal and cursed traits are available. Anvil choices offer positive traits.

## Loot

Write chances as decimals, so `0.25` means 25%. Minimum and maximum stack sizes can be 1 to 64. See [loot and drop rates](Loot-Distribution.md) for the locations each setting covers.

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

These settings control core drops from mobs changed by [other mods](Compatibility.md). Each integration has its own switch.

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
