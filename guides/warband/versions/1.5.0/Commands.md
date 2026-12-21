# Commands

All `/warband` commands are server-side. Debug subcommands require gamemaster permission.

## Inspection

| Command | Purpose |
|---------|---------|
| `/warband difficulty` | Shows local normalized difficulty, regional/spawn scaling, depth bonus, and player power. |
| `/warband region` | Shows the regional cell value and nearby regional map. |
| `/warband mobs` | Counts stamped mobs near the command source. |
| `/warband mobdebug` | Shows nearest stamped mob difficulty, role, squad id, tactics, goal binding, target, health, position, and squad state. |
| `/warband players` | Shows nearby player score, relief state, position, smart budget, and death mercy state. |
| `/warband squads` | Lists active squads near the command source, including members, morale, routing, last-known position, and threat summary. |
| `/warband encounter` | Shows encounter multiplier, smart budget, active squad count, and regional timer settings. |
| `/warband intel` | Shows illager faction heat and known survivor grudges for the executing player. |
| `/warband intel <player>` | Same as above, targeting another player. Requires gamemaster permission. |
| `/warband clear <player>` | Wipes every faction's grudges and heat from the given player. Requires gamemaster permission. |
| `/warband clear <player> <faction>` | Wipes one faction's grudges and heat from the given player. Faction names: `BLACK_HORN`, `PALE_AXE`, `RED_LEDGER`, `ASH_BANNER`, `IRON_CHOIR`. Requires gamemaster permission. |
| `/warband reload` | Re-reads `config/warband.properties` without restarting. Requires gamemaster permission. |

## Debug spawning

| Command | Purpose |
|---------|---------|
| `/warband debug spawn <difficulty>` | Spawns a stamped debug zombie at the chosen difficulty. |
| `/warband debug squad <difficulty>` | Spawns a small debug zombie squad. |
| `/warband debug revenge <difficulty>` | Forces an illager revenge party against the executing player. |
| `/warband debug bounty <difficulty>` | Forces a bounty hunter against the executing player. |
| `/warband debug stamp <difficulty>` | Re-stamps every hostile within 24 blocks at the chosen difficulty and rebinds its goals. |

### Why `debug stamp` exists

`/summon` stamps a mob at the **local** difficulty, which near world spawn is `0.00` - no tactics at all. That made every difficulty-gated behaviour impossible to exercise without travelling first. Summon whatever mob you want, run `/warband debug stamp 0.9`, and confirm with `/warband mobdebug`.

Note that the server **console** sits at the world origin, which is inside terrain, so mobs spawned from it suffocate immediately and every check reports no mobs found. Run these as a player in-game.

## Practical debugging flow

1. Use `/warband difficulty` and `/warband region` to confirm local pressure.
2. Use `/warband mobs` to confirm stamped mobs exist nearby.
3. Use `/warband mobdebug` on a suspicious mob to inspect tactics and goal binding.
4. Use `/warband squads` and `/warband players` in multiplayer fights to inspect target pressure and budgets.
5. Set `debugTacticLogs=true` to emit a machine-readable trace to the server log. Every line is `key=value`, so grepping for `EVENT=` gives the full record of what Warband decided:

```
[Warband] EVENT=SIEGE_BLOCK_REMOVED pos=12 64 -30 block=minecraft:dirt permanent=false restoreIn=1800t
[Warband] EVENT=SUSPICIOUS mob=creeper id=5380 pos=462 73 -49 player=Steve
```
