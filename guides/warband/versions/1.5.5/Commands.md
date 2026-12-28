# Commands

Run **`/warband intel`** to check your own [illager faction](Illager-War.md) heat and grudges. Any player can use it.

Every other command on this page needs Game Master permission, including the reports that show player coordinates.

## Inspect a fight

Stand where the problem is happening before you run a report. Many of them use the position and dimension of the command source.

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

**Apply edited settings.** `/warband reload` reads [config/warband.properties](Configuration.md). The previous settings stay active if loading fails.

**Clear one faction.** `/warband clear <player> <faction>` removes that faction's heat and grudges for the player. Use one of these names.

- `BLACK_HORN`
- `PALE_AXE`
- `RED_LEDGER`
- `ASH_BANNER`
- `IRON_CHOIR`

**Clear every faction.** `/warband clear <player>` removes all of that player's heat and grudges. Check that you haven't left out the faction name by accident.
