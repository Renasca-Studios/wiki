# Configuration

All settings live in `config/ascensioncores.properties` in your game or server folder. In multiplayer, the server's copy controls gameplay and your own client's copy controls the inventory dots.

| After you change | Do this |
| --- | --- |
| Rules or anvil previews | Run `/ascensioncores reload`. |
| Chest stack sizes | Run `/ascensioncores reload`, then **also run `/reload`** so Minecraft rebuilds the loot tables. |
| Inventory dots | Restart the client. |

If the file can't be read, Armory keeps the previous settings.

## Anvil and gear

| Setting | Default | Meaning |
| --- | --- | --- |
| `maxLevel` | 3 | Maximum trait count for new gear, from 1 to 3. Set to 3 to allow the final Ascendant upgrade at an anvil. |
| `showInventoryLevelMarkers` | true | Show trait dots on item icons. Set to `false` on the client and restart to hide them. |
| `playAnvilFeedback` | true | Extra anvil sounds and messages |
| `enableSalvage` | true | Enable [grindstone salvage](Anvil-Mechanics.md#salvage) |
| `salvageRefundPercent` | 0.5 | Cores returned per trait, rounded down. XP refunds stay fixed. |
| `chaosGambleMode` | false | Vary the base strength of Chaos replacements |

### Chaos gambling odds

With `chaosGambleMode` on, each replacement rolls one of these results.

| Chance | Base strength |
| ---: | --- |
| 25% | The weakest value |
| 50% | Within the usual range |
| 25% | Above the strongest normal value |

## Trait pools

You can stop a trait from appearing in future rolls. Existing gear keeps it.

1. Hold the item and run `/ascensioncores info` to see the available IDs.
2. Add the IDs to the matching list, separated by commas. Every list starts empty.

This line removes two choices from future melee rolls.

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

### Curse chance

`enableCurseTraits=true` allows [curses](Traits.md#curses) in randomly generated traits. `curseChance=0.10` gives a 10% chance when both normal and cursed traits are available. Anvil choices only offer positive traits.

## Loot

Write chances as decimals, so `0.25` means 25%. Minimum and maximum stack sizes can be anything from 1 to 64. [Loot and drop rates](Loot-Distribution.md) lists the eligible locations.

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

These settings control core drops from mobs changed by other mods. Each integration has its own on and off switch.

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

## Updating an older configuration

The first load replaces old default Ascension Core chances and maximum drop sizes with the defaults on this page. Values you customized stay as they are.

Armory can't tell if you chose an old default on purpose. If you did, set it again after updating. Leave `coreEconomyVersion=2` in the file to keep those changes.

Old per-upgrade prices and enchantment limits are ignored. These costs apply instead.

| Upgrade | Cost |
| --- | --- |
| Add or replace a trait | One matching core and five levels |
| Final [Ascendant upgrade](Trait-Synergies.md) | One Ascension Core and 12 levels |

Ordinary enchanting follows Minecraft’s rules.
