# Will my wall grow back?

**It depends on what broke it.**

- If cracks spread across one block, a miner is digging. Warband can repair that hole, by default after 90 seconds.
- If you hear a fuse and the wall explodes, you'll need to rebuild it yourself.

## Mining

A mob that can't find a route to you can try to dig through whatever is in the way. Harder blocks take longer.

- Ravagers can dig from [difficulty](Difficulty.md) 0.50.
- Zombies can dig from 0.55.
- Illagers can dig from 0.60.

### What should I build with?

Reinforce exposed spots with obsidian, deepslate or metal blocks. Dirt, logs, planks, glass, cobblestone and wool are vulnerable, including wool stairs and slabs.

Server datapacks can change the list through the `warband:siege_breakable` tag. A [creeper blast](Creepers.md) can also damage blocks that miners can't touch.

## If the hole stays open

1. Allow 90 seconds by default. A server restart keeps the pending repair.
2. Stay close enough to keep the chunk loaded, but move out of the opening. Repairs wait for clear space.
3. Check the surrounding wall. If the structure is gone, the repair is skipped.
4. Look for a block you placed in the gap. Your block always takes priority.

Other mods that break blocks can have their own repair rules.

## Server settings

Edit `config/warband.properties`, then run `/warband reload` with Game Master permission.

| Goal | Setting |
| --- | --- |
| Stop Warband miners | `siegeMiningEnabled=false` |
| Give players longer to fight before repairs | Raise `siegeMiningRestoreSeconds` |
| Leave future mined holes open | `siegeMiningPermanent=true` |
| Stop creepers from deliberately breaching walls | `creeperBreachEnabled=false`. Normal creeper explosions still happen. |
| Prevent temporary webs, ice, pillars and Enderman obstructions | `temporaryTacticBlocks=false` |

The world rule `/gamerule minecraft:mob_griefing false` also prevents new Warband block changes, along with damage to abandoned vehicles. Pending repairs still finish. This rule affects vanilla mobs too.

If you use Zombie Break & Build, see [Compatibility](Compatibility.md) for which mod handles mining.
