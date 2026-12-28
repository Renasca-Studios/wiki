# Piglins

Hurting one piglin can make its squadmates faster and stronger. This starts at difficulty 0.35, earlier than most tactics. The rules here cover Piglins and Piglin Brutes (all `AbstractPiglin`).

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Piglin Social** | diff >=0.35 | Triggers when a squadmate is hurt - the alerted piglin gets Speed I (4 sec) and Strength I (4 sec) to rally to its ally. Also plays a tactical signal effect. |
| **Pressure Unreachable** | diff >=0.35 | Will reposition to keep pressure on perched targets. |

## Why piglins get tactics earlier
Piglins already act as a group in vanilla, so Piglin Social starts at 0.35, the lowest tactic threshold in the mod. Skeleton smoke, blaze hover and witch support wait until 0.45 or higher, when the area is more clearly hostile.

## Classification

Piglins are in the smart family and can form squads. A piglin with a crossbow is a Marksman. Any other piglin is a Bruiser.

## Family rules
Piglins and Piglin Brutes cannot hurt each other with friendly fire. Zombified Piglins do **not** belong to this family. They count as [zombies](Zombies-and-Drowned.md).

## Stat buffs
Piglins get the standard stat buffs, which scale linearly with difficulty. Their vanilla response to gold armor and their crossbow accuracy are unchanged.
