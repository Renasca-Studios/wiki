# Skeletons

**Private preview 1.5.8-dev.3 for Fabric 26.4.1.**

| Biome | Natural mob spawns |
| --- | --- |
| `#c:is_swamp` (Swamp, Mangrove Swamp, Ice Marsh, Orchid Swamp) | Skeleton → Bogged |
| Desert, Desert Caves (Husk) | Skeleton → Parched |

Rushing an archer can make it change position, slip behind cover or drop smoke. Expect it to keep moving even at full health. These moves are part of its ranged tactics, so wounding it won't trigger the [low-health retreat](Universal-Behaviors.md) that Drowned use.

| [Difficulty](Difficulty.md) | Watch for |
| --- | --- |
| 0.35 | Out of combat, a skeleton can mount a riderless spider. Wither skeletons skip this. |
| 0.45 | Ranged attackers can reposition between shots. |
| 0.50 | Skeletons press targets on ledges. A Bogged can jump back and leave poison behind. |
| 0.55 | A Stray can freeze water underfoot or jump as it releases a bow shot. Temporary ice thaws back into water. |
| 0.60 | Smoke can hide a change of position. |

## Skeletons without a bow

Wither skeletons carrying swords close in for melee. Disarming a skeleton or crossbow user stops it maneuvering for shots, even if it learned ranged tactics in an older world.

## At dawn

Check just inside caves and other cover. Sun-sensitive skeletons without helmets can seek shade when they're out of combat.

## Bow timing

Skeletons fire faster and aim more accurately as difficulty rises. By default, the most they can gain is a 35% shorter firing interval and 50% less arrow spread.

Set `rangedTuningEnabled=false` to keep vanilla bow timing and spread. Pillager crossbows aren't affected by this setting.
