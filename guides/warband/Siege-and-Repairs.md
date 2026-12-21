# Will my wall grow back?

**Watch how it breaks.** If cracks spread across one block, a miner is digging. Warband can repair that hole. If you hear a fuse and the wall explodes, you'll need to rebuild it yourself.

## Mining

When a mob can't find a route to you, it can try to dig through the obstacle. Ravagers qualify at [difficulty](Difficulty.md) 0.50, zombies at 0.55 and illagers at 0.60. Harder blocks take longer.

Dirt, logs, planks, glass, cobblestone and wool, including wool stairs and slabs, are vulnerable. Reinforce exposed spots with obsidian, deepslate or metal blocks. Server datapacks can change which blocks are vulnerable through the `warband:siege_breakable` tag.

## If the hole stays open

1. Allow 90 seconds by default. A server restart keeps the pending repair.
2. Load the chunk and move out of the opening. Repairs wait for clear space.
3. Check the surrounding wall. If the structure is gone, the repair is skipped. A block you've put in the gap always takes priority.

A [creeper blast](Creepers.md) can damage blocks the miners can't touch. Other mods that break blocks can also have their own repair rules.

## Server settings

Edit `config/warband.properties` and run `/warband reload` with Game Master permission.

| Goal | Setting |
| --- | --- |
| Stop Warband miners | `siegeMiningEnabled=false` |
| Give players longer to fight before repairs | Raise `siegeMiningRestoreSeconds` |
| Leave future mined holes open | `siegeMiningPermanent=true` |
| Stop creepers from deliberately breaching walls | `creeperBreachEnabled=false`. Normal creeper explosions still happen. |
| Prevent temporary webs, ice, pillars and Enderman obstructions | `temporaryTacticBlocks=false` |

The world rule `/gamerule minecraft:mob_griefing false` also prevents new Warband block changes and damage to abandoned vehicles. Pending repairs still finish. This rule affects vanilla mobs too.

See [Compatibility](Compatibility.md) if you use Zombie Break & Build.
