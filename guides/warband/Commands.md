# Commands

Anyone can run **`/warband intel`** to see their own [illager faction](Illager-War.md) heat and grudges. Every other command below needs Game Master permission, including reports that show player coordinates.

## Inspect a fight

Run these from the place you're investigating. Many reports use the position and dimension of the command source.

| Command | What to look for |
| --- | --- |
| `/warband difficulty` | Local difficulty, spawn protection, depth bonus and player power |
| `/warband region` | Nearby regional difficulty values |
| `/warband mobs` | Number of nearby mobs with Warband data |
| `/warband mobdebug` | Nearest such mob within 24 blocks, its role, tactics, goals, target and squad |
| `/warband squads` | Members, morale, routs, last sightings and threat |
| `/warband players` | Player positions, scores, tactical mob limits and relief after death |
| `/warband encounter` | Encounter multiplier, squad count, limits and timers |
| `/warband intel <player>` | Another player's faction standing |

## Change settings or standing

- `/warband reload` reads [config/warband.properties](Configuration.md). If loading fails, the previous settings stay active.
- `/warband clear <player> <faction>` clears one faction's heat and grudges. Use `BLACK_HORN`, `PALE_AXE`, `RED_LEDGER`, `ASH_BANNER` or `IRON_CHOIR`.
- `/warband clear <player>` clears them for **every faction**.
