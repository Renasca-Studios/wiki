# Configuration

You can change XP rewards while the game is running. Every other setting needs a restart.

**In singleplayer**, install Mod Menu and YetAnotherConfigLib to get the settings screen.

1. Open **Mods**, select **Traits & Tomes**, then choose **Configure**.
2. Change the settings and save. New XP rewards apply to your open world right away.
3. Restart Minecraft if you changed anything else.

**On a dedicated server**, edit the file directly.

1. Open `config/traits_and_tomes.properties` and change the values.
2. Run `/traits reload` as an operator. All 14 XP rewards update together for everyone on the server. A successful `/reload` also reads them.
3. Restart the server if you changed anything else.

If the new XP rewards don’t take effect, look for a missing or invalid entry. The previous rates stay active until it’s fixed.

| Setting | Default | What it changes |
| --- | ---: | --- |
| `maxLevel` | 50 | Set to 0 for unlimited levels. XP costs keep increasing. |
| `firstLevelXp` | 100 | XP for level one, minimum 1 |
| `additionalXpPerLevel` | 25 | Extra XP required for each level |
| `showStructureTitles` | false | Structure names |
| `traitTomeChance` | 0.01 | Base chance from 0 to 1, scaled by [loot source](Tomes.md) |
| `resetTomeChance` | 0.004 | Chance per eligible kill, from 0 to 1 |
| `combatCriticalHits` | true | Enables Keen Edge with Players Evolved |
| `xp.hostile` | 4 | XP per 20 maximum HP, split by damage dealt |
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

Set any `xp.` reward to 0 to stop that activity from giving character XP.

Setting `combatCriticalHits` to false hides Keen Edge and suspends its bonus. Points already spent on it stay allocated until the player uses a Reset Tome or you turn the integration back on.
