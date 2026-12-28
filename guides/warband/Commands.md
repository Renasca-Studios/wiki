# Commands

Run **`/warband intel`** to see which [illager factions](Illager-War.md) are after you. It shows your own heat and grudges, and anyone can use it.

Every other command on this page needs Game Master permission. Some of them reveal player coordinates.

## Inspect a fight

Stand where the problem is before you run these. Many reports read the position and dimension of whoever or whatever runs the command.

For one mob acting strangely, start with `/warband mobdebug`. For a fight that feels too hard or too easy, start with `/warband difficulty`.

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

**Apply a config edit** with `/warband reload`. It reads [config/warband.properties](Configuration.md). If loading fails, the previous settings stay active.

**Forgive a player** by clearing their heat and grudges.

- `/warband clear <player> <faction>` clears one faction. Use `BLACK_HORN`, `PALE_AXE`, `RED_LEDGER`, `ASH_BANNER` or `IRON_CHOIR`.
- `/warband clear <player>` clears **every faction**.
