# Zombies and Drowned

Covers Zombie, Drowned, Zombified Piglin, and Husk.

## Classification

- **Zombie, Husk, Zombified Piglin**: simple family. They commit to the fight - no kiting, flanking, or retreat. They follow the squad target, regroup, and call backup.
- **Drowned**: smart family. Full tactical kit (kite, flank, break LOS, retreat).

All four are smart-eligible for squad formation.

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Zombie Horde** | diff >=0.40 | Members distribute around the target by squad index for true 360° encirclement (not just two flanks), and the surround preempts vanilla melee approach until in striking range. |
| **Zombie Pack** *(passive, all stamped zombies)* | always | Out-of-combat zombies drift toward nearby zombies within ~16 blocks, naturally clustering into small hordes instead of wandering solo. |
| **Natural Jockey** *(passive, baby zombies, non-zombified-piglin)* | diff >=0.35 | A smart-enough baby zombie out of combat will walk to a nearby riderless chicken and mount it. Chicken jockeys form in the wild without waiting on vanilla's narrow spawn roll. |
| **Water Commit** | diff >=0.70 | Zombies in water stay aggressive instead of passively sinking. Long-term water commitment causes controlled drowning damage, accelerating the vanilla drowned conversion. |
| **Leap Unreachable** | diff >=0.80 | Will leap to reach players on perches. |
| **Siege Mine** | diff >=0.55 | When a target genuinely cannot be pathed to, zombies break through the wall in the way. Only blocks in the `warband:siege_breakable` tag, only when pathing has actually failed, and only with `mobGriefing` on. Digging shows real block-break cracks, and breaches reseal themselves after 90s by default. See [Universal Behaviors](Universal-Behaviors.md). |

> **Removed in 1.4.0:** *Mob Stack Climb.* It could never fire — a minimum-distance check ruled it out in exactly the situation it was built for, and it tried to pathfind onto another mob's head, which the game cannot do. Leaping covers "slightly above" and siege mining covers "genuinely unreachable".

## Sun shelter
Predictive: zombies path to shade at dawn (daytime + sky exposure + no helmet) before they catch fire. **Out of combat only** — a zombie that has a target commits to it and burns, as in vanilla. Husks and Drowned aren't sun-sensitive, so the goal never triggers for them.

## Friendly family
All four (Zombie, Drowned, Husk, ZombifiedPiglin) count as the same "zombie family" for friendly-fire and squad-recruitment purposes.

## Stat buffs
Like all stamped mobs, Zombies get small linear stat buffs scaled by difficulty: max health, attack damage, movement speed, knockback resistance. The defaults are deliberately modest - the threat is the AI, not stat inflation.
