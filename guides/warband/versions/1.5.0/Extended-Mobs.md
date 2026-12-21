# Extended Mobs

Less-common hostile mobs that receive a single tailored tactic. Gated by the `extendedMobTacticsEnabled` config flag (on by default). Smart-family in the squad system; all also get Pressure Unreachable at their tactic threshold (except Shulker and Ghast).

## Guardian

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Guardian Surge** | diff >=0.45 | Gets Dolphin's Grace (5 sec) and navigates aggressively toward the target at speed 1.35. Effectively a torpedo run. |

## Shulker

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Shulker Lockdown** | diff >=0.50 | Applies Slowness I (4 sec) to the visible target on each tactic tick. Plays an ambient warning sound. Compounds with vanilla Levitation. |

## Ghast

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Ghast Reposition** | diff >=0.45 | When engaged, drifts backward away from the target while gaining altitude - hard to corner and harder to bow down. Plays a warning sound. |

## Cave Spider

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Cave Spider Ambush** | diff >=0.45 | Within 5 blocks of the target: applies Poison (5 sec) and gives itself Speed I (4 sec). |
| **Pressure Unreachable** | diff >=0.45 | Climbs to perched positions. |

Cave Spiders also count under the Spider family for friendly fire.

## Ravager

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Ravager Breaker** | diff >=0.50 | Charges directly at the target with elevated movement vector. Plays a Ravager roar. Used to break walls of allies or ranks of village defenders. |
| **Pressure Unreachable** | diff >=0.50 | Will smash through obstacles to reach perched players. |

## Warden

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Warden Pressure** | diff >=0.35 (lowest in the mod) | Gets Strength I (5 sec) and Speed (5 sec - Speed II if target is >12 blocks away). Plays Warden Angry. The Speed-II-at-distance rule means you can't kite a stamped Warden the way you can a vanilla one. |
| **Pressure Unreachable** | diff >=0.35 | Will pursue into normally-safe spots. |
