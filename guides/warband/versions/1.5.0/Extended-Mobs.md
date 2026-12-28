# Extended Mobs

Guardians, shulkers, ghasts, cave spiders, ravagers and wardens each get one tactic of their own. All of them except the Shulker and Ghast also get Pressure Unreachable at the same threshold, so a perch may not keep you safe.

These mobs are in the smart family for squads. Set `extendedMobTacticsEnabled` to turn their tactics on or off. It is on by default.

## Guardian

Expect a fast rush through the water.

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Guardian Surge** | diff >=0.45 | Gets Dolphin's Grace (5 sec) and navigates aggressively toward the target at speed 1.35. Effectively a torpedo run. |

## Shulker

Break its line of sight, because the slowness only applies while it can see you.

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Shulker Lockdown** | diff >=0.50 | Applies Slowness I (4 sec) to the visible target on each tactic tick. Plays an ambient warning sound. Compounds with vanilla Levitation. |

## Ghast

A ghast backs away and climbs once the fight starts, so long bow shots get harder.

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Ghast Reposition** | diff >=0.45 | When engaged, drifts backward away from the target while gaining altitude - hard to corner and harder to bow down. Plays a warning sound. |

## Cave Spider

Stay more than 5 blocks away to avoid the ambush.

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Cave Spider Ambush** | diff >=0.45 | Within 5 blocks of the target: applies Poison (5 sec) and gives itself Speed I (4 sec). |
| **Pressure Unreachable** | diff >=0.45 | Climbs to perched positions. |

Cave Spiders and [Spiders](Spiders.md) count as one family for friendly fire.

## Ravager

The roar warns you that it is charging.

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Ravager Breaker** | diff >=0.50 | Charges directly at the target with elevated movement vector. Plays a Ravager roar. Used to break walls of allies or ranks of village defenders. |
| **Pressure Unreachable** | diff >=0.50 | Will smash through obstacles to reach perched players. |

## Warden

Running to a distance makes a stamped Warden faster, so the usual kiting does not work as it does in vanilla.

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Warden Pressure** | diff >=0.35 (lowest in the mod) | Gets Strength I (5 sec) and Speed (5 sec - Speed II if target is >12 blocks away). Plays Warden Angry. The Speed-II-at-distance rule means you can't kite a stamped Warden the way you can a vanilla one. |
| **Pressure Unreachable** | diff >=0.35 | Will pursue into normally-safe spots. |
