# Skeletons

Skeletons try to shoot from high ground, back away when you close in and duck out of sight under pressure. As difficulty rises, they also shoot faster and straighter.

This page covers the Skeleton, Stray and Wither Skeleton (all `AbstractSkeleton`). The table also lists a tactic for the Bogged.

## Bow play
Expect a squad at difficulty 0.6 to spread into firing positions, stay out of sword range and move as you approach. Positioning is the main change to watch for. Apart from the ranged tuning below, vanilla bow accuracy and timing are unchanged.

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

## Ranged tuning *(1.4.0)*

Skeleton fire rate and accuracy scale with **Warband** difficulty as well as the world difficulty setting. Before 1.4.0, a skeleton at difficulty 0.9 shot exactly like one at world spawn.

| Setting | What it limits | Value |
|---|---|---|
| `rangedCadenceBonusMax` | Fire rate bonus | 0.35 |
| `rangedAccuracyBonusMax` | Accuracy bonus | 0.50 |

There is also a hard minimum on the time between shots. At full difficulty, skeletons fire somewhat faster and somewhat straighter, but never perfectly. Turn the scaling on or off with `rangedTuningEnabled`.

## Classification

Skeletons are in the smart family, and their default role is **Marksman**.

The skeleton notes for this version list a retreat at low health from difficulty 0.35. [Universal Behaviors](Universal-Behaviors.md) limits that retreat to illagers, piglins and drowned, and says skeletons fight to the death.

## Family rules
- Skeletons, Strays and Wither Skeletons count as one family. They can recruit each other and cannot hurt each other with friendly fire.
- Skeletons head for shade at dawn before they burn. See Sun Shelter in [Universal Behaviors](Universal-Behaviors.md).
- Wither Skeletons never seek shade because sunlight does not hurt them, although they inherit the same goal.
