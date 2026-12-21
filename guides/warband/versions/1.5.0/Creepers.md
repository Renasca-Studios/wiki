# Creepers

## Classification

Smart family in the squad system, though they don't form natural squads with other creepers. They can be drafted as squadmates when other squads call for backup if nearby and eligible.

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Creeper Stalk** | diff >=0.55 | Stalks the player from off-axis instead of beelining. Approaches from the flank, breaks contact briefly if spotted. |
| **Pressure Unreachable** | diff >=0.55 | Will path around obstacles or press the perch supporting you. |
| **Creeper Breach** | diff >=0.60 | A creeper that cannot path to you walks to the wall between you and detonates against it. Vanilla creepers only swell within ~3 blocks of a *reachable* target, so one layer of dirt made you immune to the one mob whose whole identity is removing walls. Requires `mobGriefing`. |

## Cats and ocelots

Creepers fear them, as in vanilla. Warband's own creeper tactics yield entirely while a cat or ocelot is within the vanilla 6-block fear radius — a creeper too scared to approach is too scared to flank.

> **Note on damage:** creeper breaching is the **one exception** to Warband's reversible siege damage. The blast is an ordinary vanilla explosion, so its crater is permanent regardless of `siegeMiningPermanent`, and it can remove blocks the siege tag excludes (an iron door among them). Set `creeperBreachEnabled=false` for a world that must take no lasting damage.

## Naturally Charged

At diff >=0.55 a creeper has a small chance to spawn already charged - the chance ramps from 0% at diff 0.55 up to ~30% at diff 1.0. The spawn is signaled by a visual-only lightning bolt at the creeper's position (no fires set, no AoE damage). The creeper then has its full charged-blast radius and damage.

This is the high-difficulty spectacle reward and is gated by all the same global checks - Peaceful disables it, regional pressure has to be high, etc.

## Stat buffs
Standard stamped-mob stat buffs apply: health, speed, knockback resistance. Note that vanilla creepers have no attack-damage attribute, so the damage modifier silently skips them - their threat comes from the explosion, which is unmodified.
