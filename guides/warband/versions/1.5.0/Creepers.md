# Creepers

From difficulty 0.55, creepers approach from the side and can spawn already charged. From 0.60, one that cannot reach you will blow a hole in your wall. That damage is permanent.

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Creeper Stalk** | diff >=0.55 | Stalks the player from off-axis instead of beelining. Approaches from the flank, breaks contact briefly if spotted. |
| **Pressure Unreachable** | diff >=0.55 | Will path around obstacles or press the perch supporting you. |
| **Creeper Breach** | diff >=0.60 | A creeper that cannot path to you walks to the wall between you and detonates against it. Vanilla creepers only swell within ~3 blocks of a *reachable* target, so one layer of dirt made you immune to the one mob whose whole identity is removing walls. Requires `mobGriefing`. |

> **Protect your base.** Set `creeperBreachEnabled=false` if your world must take no lasting damage. Creeper breaching is the **one exception** to Warband's reversible siege damage. The blast is an ordinary vanilla explosion, so the crater stays whatever `siegeMiningPermanent` is set to. It can also remove blocks that siege mining cannot, including an iron door.

## Cats and ocelots

Keep a cat or ocelot nearby. Creepers fear them as in vanilla, and Warband's creeper tactics stop completely while one is within the vanilla 6-block fear radius.

## Naturally Charged

From difficulty 0.55, a creeper has a small chance to spawn already charged. The chance rises from 0% at 0.55 to about 30% at 1.0.

Look for a lightning bolt at the creeper's position. The bolt is only visual, so it starts no fires and deals no area damage. The creeper itself has the full charged blast radius and damage.

The usual global checks still apply. Peaceful prevents these spawns, and regional pressure has to be high.

## Stat buffs
Creepers get the standard health, speed and knockback resistance buffs. Their explosion is unmodified. They have no attack-damage attribute in vanilla, so Warband's damage buff has no effect on them.

## Classification

Creepers are in the smart family but do not form natural squads with each other. Another squad calling for backup can recruit a creeper that is nearby and eligible.
