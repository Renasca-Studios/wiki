# Configuration

You can change XP rewards, level costs, the level cap and tome chances. XP rewards can be updated while you play. Other settings need a restart.

## Singleplayer

You need Mod Menu and YetAnotherConfigLib to open the settings screen.

1. Open **Mods** and select **Traits & Tomes**.
2. Choose **Configure**, make your changes and save.
3. Restart Minecraft if you changed anything other than XP rewards. Those apply to your open world when you save.

## Dedicated server

1. Edit `config/traits_and_tomes.properties`.
2. Run `/traits reload` as an operator to apply the XP rewards. A successful `/reload` also reads them.
3. Restart the server if you changed any other setting.

All 14 XP rewards change together for everyone on the server. If an entry is missing or invalid, the previous rates stay active.

## Settings

The 14 XP rewards are the entries that start with `xp.`. Set one to 0 to stop that activity from giving character XP.

| Setting | Default | What it changes |
| --- | ---: | --- |
| `maxLevel` | 50 | Set to 0 for unlimited levels. XP costs keep increasing. |
| `firstLevelXp` | 100 | XP for level one, minimum 1 |
| `additionalXpPerLevel` | 25 | Extra XP required for each level |
| `traitTomeChance` | 0.01 | Base chance from 0 to 1, scaled by [loot source](Tomes.md) |
| `resetTomeChance` | 0.004 | Chance per eligible kill, from 0 to 1 |
| `combatCriticalHits` | true | Enables Keen Edge with Player Combat Evolved |
| `xp.hostile` | 2 | XP per 20 maximum HP, split by damage dealt |
| `xp.cropPerHarvest` | 0.1 | XP per mature crop. Ten crops give 1 XP |
| `xp.biome` | 40 | XP for finding a new biome after the starting biome |
| `xp.trial` | 100 | XP for a qualifying trial |
| `xp.boss` | 100 | Shared XP per qualifying boss, split by damage dealt |
| `xp.treasure` | 5 | Fishing treasure |
| `xp.breeding` | 2 | Baby bred |
| `xp.archaeology` | 5 | Brushed find |
| `xp.chest` | 5 | First player to open a generated chest or chest minecart |
| `xp.raid` | 60 | Each hero of a won raid |
| `xp.commonOre` | 0.5 | Coal or copper |
| `xp.ore` | 1 | Iron, gold, lapis, redstone or quartz |
| `xp.rareOre` | 3 | Diamond or emerald |
| `xp.scrap` | 2 | Each netherite scrap collected from a furnace |

## What happens if I turn off Keen Edge?

Setting `combatCriticalHits` to false hides Keen Edge and suspends its bonus. Points already spent on it stay there until you use a Reset Tome or turn the integration back on.
