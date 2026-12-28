# Skeletons

Rushing a skeleton can make it move. Ranged skeletons can change firing positions, escape behind cover or drop smoke when you close in.

Wounding one won't make it flee. Skeletons move to keep their shot and don't use the [low-health retreat](Universal-Behaviors.md) that Drowned do.

| [Difficulty](Difficulty.md) | Watch for |
| --- | --- |
| 0.35 | Out of combat, a skeleton can mount a riderless spider. Wither skeletons skip this. |
| 0.45 | Ranged attackers can reposition between shots. |
| 0.50 | Skeletons press targets on ledges. A Bogged can jump back and leave poison behind. |
| 0.55 | A Stray can freeze water underfoot or jump as it releases a bow shot. Temporary ice thaws back into water. |
| 0.60 | Smoke can hide a change of position. |

**Check the weapon.** Wither skeletons carrying swords close in for melee. A disarmed skeleton or crossbow user stops maneuvering for shots, even if it learned ranged tactics in an older world.

**Check the shade at dawn.** Sun-sensitive skeletons without helmets can seek shelter when out of combat, so an archer may be waiting just inside cover.

## Bow timing

Skeletons fire faster and aim more accurately at high difficulty. By default, they can lose up to 35% of the firing interval and 50% of arrow spread.

To keep vanilla bow timing and spread, set `rangedTuningEnabled=false` on the server. Pillager crossbows aren't affected by this setting.
