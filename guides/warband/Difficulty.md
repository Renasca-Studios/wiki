# Difficulty

Warband uses a local score between 0 and 1. A tactic's threshold tells you when a mob can use it. The mob still needs an opportunity, such as a blocked path or a clear shot. Game Masters can check their location with `/warband difficulty` and nearby areas with `/warband region`.

## What makes a place dangerous?

The server sets `difficultyMode` in [Configuration](Configuration.md).

- **REGIONAL** is the default. Spend time in an area with strong equipment and the score rises. More players can raise it further. Once players leave, the score starts falling after a two-minute grace period by default.
- **DISTANCE** uses distance from the Overworld spawn coordinates. By default, the distance contribution reaches its maximum at 4,096 blocks.

The Overworld starts with a 96-block safe radius for ordinary spawns. In regional mode, local pressure builds over the next 256 blocks. Special encounters can still have their own minimums. For example, by default Warband gives spawner mobs a minimum of 0.45.

## Terrain and dimensions

Outside the safe radius, deep Overworld caves add up to 0.25. The bonus starts below Y 48 and reaches its maximum at Y -48. The Nether adds 0.25 and the End adds 0.35. The total caps at 1. Peaceful returns a local score of zero.

## After a death

`deathReliefSeconds` can temporarily reduce the dead player's contribution to regional difficulty. It defaults to zero. [Multiplayer death mercy](Multiplayer.md) is a separate, local reduction in the chance of enhanced encounters. It leaves the area's memory intact.
