# Endermen

Endermen still leave you alone until you look at one or hit one. Shooting at an enderman now brings it straight to you, and from difficulty 0.55 it tries to block your escape during a fight.

## Eye contact, preserved

Being near other hostile mobs does not turn endermen against you. Other smart mobs share targets by line of sight, but an enderman ignores a target passed on by its squad. If zombies spot you, an enderman in their squad stays neutral.

It becomes involved only when you look at it, you hit it or it engages a target that is not a player. A missed arrow landing nearby does not count.

## Arrow provoke

Shooting an enderman with any projectile makes it come for you, even though it dodges the damage.

1. The enderman teleports to a spot **3 blocks in front of where you're looking**, using vanilla's search for safe footing. If there is no footing there, it appears 2.5 blocks behind you.
2. The teleport sound plays at both ends, so you hear it leave and arrive.
3. It targets you and enters its "creepy" stared-at state.

Turn this on or off with `endermanProvokeEnabled`.

## Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Enderman Disrupt** | diff >=0.55 | When engaged with a target within 18 blocks, places a short-lived block (or its carried block) in front of where the target is looking to block escape, then teleports behind them. ~5-second cooldown. |
| **Pressure Unreachable** | diff >=0.55 | Will teleport to perches the player is using for safety. |

## Classification

Endermen are in the smart family and can join squads.

## Friendly fire
Endermen share no family with other mobs. They are only protected from friendly fire by members of their own squad.
