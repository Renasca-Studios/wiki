# Difficulty

Every place has a local score between 0 and 1. The higher it is, the more tactics mobs can use there.

When a guide lists a number such as 0.45, mobs can use that tactic once the local score reaches it. They still need an opportunity, such as a blocked path or a clear shot.

Game Masters can check their location with `/warband difficulty` and nearby areas with `/warband region`.

## What makes a place dangerous?

The answer depends on `difficultyMode` in the server's [Configuration](Configuration.md).

| Mode | What raises the score |
| --- | --- |
| **REGIONAL** (default) | Spending time in an area with strong equipment. More players can raise it further. |
| **DISTANCE** | Distance from the Overworld spawn coordinates. By default, this contribution reaches its maximum at 4,096 blocks. |

In regional mode, an area calms down once players leave. By default, the score starts falling after a two-minute grace period.

### Near spawn

The Overworld starts with a 96-block safe radius for ordinary spawns. In regional mode, local pressure then builds over the next 256 blocks.

Special encounters can have their own minimums. Mobs from a spawner, for example, have a default minimum of 0.45.

## Terrain and dimensions

Some places add to the score.

| Place | Added difficulty |
| --- | --- |
| Deep Overworld caves outside the safe radius | Up to 0.25. Starts below Y 48 and reaches its maximum at Y -48. |
| The Nether | 0.25 |
| The End | 0.35 |

The total never goes above 1. On Peaceful, the local score is zero.

## After a death

Two separate systems can ease the pressure.

- `deathReliefSeconds` temporarily reduces the dead player's contribution to regional difficulty. It defaults to zero.
- [Multiplayer death mercy](Multiplayer.md) lowers the chance of enhanced encounters near the death. The area's stored difficulty doesn't change.
