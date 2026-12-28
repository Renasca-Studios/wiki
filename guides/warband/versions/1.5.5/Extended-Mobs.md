# Other hostile mobs

Find the mob you're facing and the [local difficulty](Difficulty.md) where its extra attack begins.

| Mob | [Difficulty](Difficulty.md) | What to watch for |
| --- | --- | --- |
| Warden | 0.35 | Gets Strength I and Speed for five seconds. Speed rises to level II when the target is more than 12 blocks away. |
| Guardian | 0.45 | Uses Dolphin's Grace to rush a target underwater. |
| Ghast | 0.45 | Climbs and drifts away. When facing you from less than 64 blocks away, it can fire a spread from the same spot and at the same time as its normal fireball. |
| [Cave spider](Spiders.md) | 0.45 | Gains Speed I and poisons a target less than five blocks away. |
| Shulker | 0.50 | Applies Slowness to a target in view, making the next projectile harder to dodge. |
| Ravager | 0.50 | Roars and charges. A blocked ravager can also [dig through walls](Siege-and-Repairs.md). |

## Turn these attacks off

| Goal | Setting |
| --- | --- |
| Disable every special attack above, plus the [Bogged backdash and Stray jump shot](Skeletons.md) | `extendedMobTacticsEnabled=false` |
| Disable the ghast's volley but keep its movement | `ghastVolleyEnabled=false` |

A ravager's digging has its own switch under [siege settings](Siege-and-Repairs.md#server-settings).
