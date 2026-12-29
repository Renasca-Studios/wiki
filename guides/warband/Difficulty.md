# Difficulty

Your Traits & Tomes character level sets a minimum player gear score for all local difficulty calculations. This is enabled by default, and `characterLevelEnabled=false` turns it off.

| Character level | Minimum gear score |
| --- | --- |
| 10 | 0.1 |
| 30 | 0.3 |
| 50 and above | 0.5 |

Every place has a local difficulty score between 0 and 1. The higher the score, the more tactics mobs can use there.

When a guide says a tactic starts at 0.45, a mob can use it once the local score reaches 0.45. It still needs the right opening, such as a blocked path or a clear shot.

Game Masters can check their own location with `/warband difficulty` and nearby areas with `/warband region`.

## What makes a place dangerous?

That depends on the server's `difficultyMode` in [Configuration](Configuration.md).

- **REGIONAL** is the default. The score rises when you spend time in an area with strong equipment, and more players can raise it further. Once players leave, it starts falling after a two-minute grace period by default.
- **DISTANCE** uses distance from the Overworld spawn coordinates. By default, the distance contribution reaches its maximum at 4,096 blocks.

### Near spawn

The first 96 blocks around Overworld spawn are a safe radius for ordinary spawns. In regional mode, local pressure builds over the next 256 blocks.

Special encounters can have their own minimums. Spawner mobs, for example, have a default minimum of 0.45.

## Terrain and dimensions

| Location | Added difficulty |
| --- | --- |
| Deep Overworld caves outside the safe radius | Up to 0.25. The bonus starts below Y 48 and reaches its maximum at Y -48. |
| The Nether | 0.25 |
| The End | 0.35 |

The total caps at 1. On Peaceful, the local score is zero.

## After a death

Two separate features can ease the pressure.

- **[Multiplayer death mercy](Multiplayer.md)** lowers the chance of enhanced encounters near the death. It leaves the area's memory intact.
- **`deathReliefSeconds`** temporarily reduces the dead player's contribution to regional difficulty. It defaults to zero, so a server has to set it.
