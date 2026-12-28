# Commands

Start with `/warband difficulty` to see why an area is hard, or `/warband mobdebug` to see what the nearest stamped mob is doing. A stamped mob is one Warband has assigned a difficulty.

All `/warband` commands run on the server. Debug subcommands require gamemaster permission, as do the commands marked below.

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

Use these to test a fight at a chosen difficulty without travelling to a harder area.

| Command | Purpose |
|---------|---------|
| `/warband debug spawn <difficulty>` | Spawns a stamped debug zombie at the chosen difficulty. |
| `/warband debug squad <difficulty>` | Spawns a small debug zombie squad. |
| `/warband debug revenge <difficulty>` | Forces an illager revenge party against the executing player. |
| `/warband debug bounty <difficulty>` | Forces a bounty hunter against the executing player. |
| `/warband debug stamp <difficulty>` | Re-stamps every hostile within 24 blocks at the chosen difficulty and rebinds its goals. |

### Why `debug stamp` exists

A mob made with `/summon` is stamped at the **local** difficulty. Near world spawn that is `0.00`, so it has no tactics at all. To test a mob at a higher difficulty, stamp it again.

1. Summon the mob you want.
2. Run `/warband debug stamp 0.9`.
3. Check the result with `/warband mobdebug`.

Run these commands as a player in the game. The server **console** sits at the world origin, inside terrain, so mobs spawned from it suffocate immediately and every check reports that no mobs were found.

## Practical debugging flow

1. Run `/warband difficulty` and `/warband region` to confirm local pressure.
2. Run `/warband mobs` to confirm there are stamped mobs nearby.
3. Run `/warband mobdebug` near a mob that is acting oddly to see its tactics and goal binding.
4. In multiplayer fights, run `/warband squads` and `/warband players` to see target pressure and budgets.
5. Set `debugTacticLogs=true` to write a trace to the server log. Details are stored as `key=value`, so searching for `EVENT=` gives the full record of what Warband decided.

```
[Warband] EVENT=SIEGE_BLOCK_REMOVED pos=12 64 -30 block=minecraft:dirt permanent=false restoreIn=1800t
[Warband] EVENT=SUSPICIOUS mob=creeper id=5380 pos=462 73 -49 player=Steve
```
