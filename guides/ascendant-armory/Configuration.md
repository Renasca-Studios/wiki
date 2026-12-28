# Configuration

All settings are in `config/ascensioncores.properties`, inside your game or server folder. In multiplayer, the server’s copy controls gameplay. Your own client’s copy controls the inventory dots.

## Change a setting

1. Edit the file and save it.
2. Run `/ascensioncores reload` to refresh the rules and anvil previews.
3. **If you changed chest stack sizes, also run `/reload`** so Minecraft rebuilds the loot tables.

Inventory dots are the exception. Restart your client after changing them.

If the file can’t be read, Armory keeps the previous settings.

## Anvil and gear

| Setting | Default | Meaning |
| --- | --- | --- |
| `maxLevel` | 3 | Maximum trait count for new gear, from 1 to 3. Set to 3 to allow the final Ascendant upgrade at an anvil. |
| `showInventoryLevelMarkers` | true | Show trait dots on item icons. Set to `false` on the client and restart to hide them. |
| `playAnvilFeedback` | true | Extra anvil sounds and messages |
| `chaosGambleMode` | false | Vary the base strength of Chaos replacements |

With `chaosGambleMode` on, each Chaos Core replacement rolls one of these results.

- 25% chance of the weakest value
- 50% chance to land within the usual range
- 25% chance to exceed the strongest normal value

## Trait pools

You can stop a trait from appearing in future rolls. Gear that already has it keeps it.

Hold an item and run `/ascensioncores info` to see the available IDs. Add the ones you don’t want to the matching list, separated by commas. Each list starts empty. This line removes two traits from future melee rolls.

```properties
disabledWeaponTraits=venom,wither
```

| Pool | Setting |
| --- | --- |
| Melee | `disabledWeaponTraits` |
| Ranged | `disabledRangedTraits` |
| Armor | `disabledArmorTraits` |
| Tools | `disabledToolTraits` |

The trait that applies Weakness is `enfeeble`. An existing `shock` entry still excludes that same trait.

### Curses

[Curses](Traits.md#curses) only appear in randomly generated traits. Anvil choices offer positive traits.

- `enableCurseTraits=true` allows curses.
- `curseChance=0.10` gives a 10% chance when both normal and cursed traits are available.

## Loot

Write chances as decimals, so `0.25` means 25%. Minimum and maximum stack sizes can be anything from 1 to 64. See [loot and drop rates](Loot-Distribution.md) for the locations each setting affects.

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

These settings only matter if you have the matching mod. Set its `enable` option to `false` to turn that integration off.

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

The first load replaces old default Ascension Core chances and maximum drop sizes with the new defaults above. Custom values that differ from the old defaults stay in place.

If you chose one of the old defaults on purpose, set it again after the update. Leave `coreEconomyVersion=2` in the file to keep those changes.

Armory ignores old per-upgrade prices and enchantment limits. These costs apply instead.

- Adding or replacing a trait costs one matching core and five levels.
- The final [Ascendant upgrade](Trait-Synergies.md) costs one Ascension Core and 12 levels.

Ordinary enchanting follows Minecraft’s rules.
