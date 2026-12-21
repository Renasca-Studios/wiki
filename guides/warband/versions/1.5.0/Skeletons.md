# Skeletons

Covers Skeleton, Stray, and Wither Skeleton (all `AbstractSkeleton`).

## Classification

Smart family. Default role is **Marksman** since they're ranged - they kite the player, seek elevation, and break line of sight under pressure. Retreat at low HP from diff >=0.35.

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Pressure Unreachable** | diff >=0.50 | Reposition to maintain firing lines on perched players. |
| **Skeleton Smoke** | diff >=0.60 | Drops a brief smoke effect to break the player's vision and cover a retreat or reposition. |
| **Frost Walker** *(Stray only)* | diff >=0.55 | Strays can freeze the ground beneath them, slowing pursuers and giving themselves a kiting surface. |
| **Stray Jump Shot** *(Stray only)* | diff >=0.55 | Strays can hop forward and fire mid-movement, making their slow arrows harder to ignore at range. |
| **Bogged Back-Dash** *(Bogged only)* | diff >=0.55 | Bogged mobs can jump backward and leave a short poison cloud when the target gets close. |
| **Dusk Perch** *(passive, all stamped skeletons)* | always | Out-of-combat skeletons climb nearby high ground (sky-exposed, sampled from the heightmap) at dusk/night, so they engage from elevation when a player wanders into range. |
| **Natural Jockey** *(passive, non-Wither skeletons)* | diff >=0.35 | A smart-enough skeleton out of combat will walk to a nearby riderless spider and mount it. Spider jockeys form in the wild without waiting on vanilla's narrow spawn roll. |

## Family rules
- All three subtypes share friendly-fire immunity and squad-recruitment as one family.
- Wither Skeletons inherit the sun-shelter goal but never trigger it (not sun-sensitive).
- Skeletons predictively path to shade at dawn — see Universal Behaviors > Sun Shelter.

## Ranged tuning *(1.4.0)*

Skeleton shot cadence and accuracy now scale with **Warband** difficulty, not just the world difficulty setting - previously a skeleton at difficulty 0.9 shot exactly like one standing at world spawn. Bounded by `rangedCadenceBonusMax` (0.35) and `rangedAccuracyBonusMax` (0.50), with a hard floor on shot interval, so a fully-ramped skeleton fires somewhat faster and somewhat straighter, never perfectly. Toggle: `rangedTuningEnabled`.

## Bow play
Vanilla bow accuracy and timing is unchanged - the difference is positioning. A diff-0.6 skeleton squad will set up firing arcs, refuse to bunch into your sword range, and reposition when you start closing.
