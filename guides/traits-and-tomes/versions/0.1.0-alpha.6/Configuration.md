# Configuration

For singleplayer, open **Mods**, select **Traits & Tomes**, then choose **Configure**. The screen requires Mod Menu and YetAnotherConfigLib. Saving applies XP rewards to your open world. Restart Minecraft for other settings.

For a dedicated server, edit `config/traits_and_tomes.properties` and run `/traits reload` as an operator. All 14 XP rewards change together for everyone on the server. A successful `/reload` also reads the rates. Set a reward to 0 to disable it. If an entry is missing or invalid, the previous rates stay active. Restart the server for other settings.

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

Set a reward to 0 to disable that source of character XP.

Turning off Keen Edge hides it and suspends the bonus. Its ranks stay allocated until you use a Reset Tome or turn the integration back on.
