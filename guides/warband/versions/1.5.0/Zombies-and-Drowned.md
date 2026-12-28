# Zombies and Drowned

Zombies gather into hordes and, from difficulty 0.40, surround you on every side. Walls and perches become less reliable as difficulty rises. This page covers the Zombie, Drowned, Zombified Piglin and Husk.

| Your defense | When zombies can beat it |
|---|---|
| Hiding behind a breakable wall | From difficulty 0.55 |
| Luring them into water to make them passive | From difficulty 0.70 |
| Standing on a perch | From difficulty 0.80 |

Build with obsidian, deepslate or metal blocks to stop them digging through. [Universal Behaviors](Universal-Behaviors.md) explains which blocks are safe.

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Zombie Horde** | diff >=0.40 | Members distribute around the target by squad index for true 360° encirclement (not just two flanks), and the surround preempts vanilla melee approach until in striking range. |
| **Zombie Pack** *(passive, all stamped zombies)* | always | Out-of-combat zombies drift toward nearby zombies within ~16 blocks, naturally clustering into small hordes instead of wandering solo. |
| **Natural Jockey** *(passive, baby zombies, non-zombified-piglin)* | diff >=0.35 | A smart-enough baby zombie out of combat will walk to a nearby riderless chicken and mount it. Chicken jockeys form in the wild without waiting on vanilla's narrow spawn roll. |
| **Water Commit** | diff >=0.70 | Zombies in water stay aggressive instead of passively sinking. Long-term water commitment causes controlled drowning damage, accelerating the vanilla drowned conversion. |
| **Leap Unreachable** | diff >=0.80 | Will leap to reach players on perches. |
| **Siege Mine** | diff >=0.55 | When a target genuinely cannot be pathed to, zombies break through the wall in the way. Only blocks in the `warband:siege_breakable` tag, only when pathing has actually failed, and only with `mobGriefing` on. Digging shows real block-break cracks, and breaches reseal themselves after 90s by default. See [Universal Behaviors](Universal-Behaviors.md). |

> **Mob Stack Climb was removed in 1.4.0.** It could never trigger. A minimum-distance check ruled it out in the situation it was built for, and it relied on walking onto another mob's head, which the game's pathfinding cannot do. Zombies now leap at targets slightly above them and mine toward targets they cannot reach.

## Sun shelter
Zombies head for shade at dawn before they catch fire. They do this in daytime when they are exposed to the sky and have no helmet.

This happens **out of combat only**. A zombie that is already after you keeps attacking and burns, as in vanilla. Husks and Drowned are not sun-sensitive here, so they never use this behavior.

## Classification

- **Zombies, Husks and Zombified Piglins** are in the simple family. They follow the squad's target, regroup and call backup. They do not kite, flank or retreat.
- **Drowned** are in the smart family. They can kite, flank, break line of sight and retreat.

All four are eligible to form squads.

## Friendly family
Zombies, Drowned, Husks and Zombified Piglins all count as the zombie family. They can recruit each other and are protected from each other's friendly fire.

## Stat buffs
Zombies get small boosts to max health, attack damage, movement speed and knockback resistance. These rise linearly with difficulty, as they do for all stamped mobs. The defaults are modest, so most of the added danger comes from how zombies behave.
