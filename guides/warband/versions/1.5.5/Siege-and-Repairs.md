# Will my wall grow back?

It depends on what broke it.

| What you notice | Cause | Will Warband repair it? |
| --- | --- | --- |
| Cracks spreading across one block | A miner is digging | It can repair the hole |
| A fuse, then an explosion | A creeper | No, rebuild it yourself |

## Mining

A mob that can't find a route to you can try to dig through whatever is in the way.

| Mob | [Difficulty](Difficulty.md) |
| --- | --- |
| Ravagers | 0.50 |
| Zombies | 0.55 |
| Illagers | 0.60 |

**Vulnerable blocks** include dirt, logs, planks, glass, cobblestone and wool, along with wool stairs and slabs. Harder blocks take longer to dig.

**For exposed spots,** use obsidian, deepslate or metal blocks.

Server datapacks can change which blocks are vulnerable through the `warband:siege_breakable` tag.

## If the hole stays open

1. Allow 90 seconds by default. A server restart keeps the pending repair.
2. Load the chunk and move out of the opening. Repairs wait for clear space.
3. Check the surrounding wall. If the structure is gone, the repair is skipped.
4. Look for a block you've already put in the gap. Your block always takes priority.

If it still hasn't closed, a [creeper blast](Creepers.md) may have made the hole. Creepers can damage blocks that miners can't touch. Other mods that break blocks can also have their own repair rules.

## Server settings

Edit `config/warband.properties` and run `/warband reload` with Game Master permission.

| Goal | Setting |
| --- | --- |
| Stop Warband miners | `siegeMiningEnabled=false` |
| Give players longer to fight before repairs | Raise `siegeMiningRestoreSeconds` |
| Leave future mined holes open | `siegeMiningPermanent=true` |
| Stop creepers from deliberately breaching walls | `creeperBreachEnabled=false`. Normal creeper explosions still happen. |
| Prevent temporary webs, ice, pillars and Enderman obstructions | `temporaryTacticBlocks=false` |

### Using the mob griefing rule

`/gamerule minecraft:mob_griefing false` prevents new Warband block changes and damage to abandoned vehicles. Pending repairs still finish. This world rule affects vanilla mobs too.

If you use Zombie Break & Build, see [Compatibility](Compatibility.md).
