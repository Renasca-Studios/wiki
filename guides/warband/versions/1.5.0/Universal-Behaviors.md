# Universal Behaviors

These behaviors are shared by many kinds of mobs. Use the table to see when the main ones begin and which setting controls each one.

| What mobs do | Who and when | Setting |
|---|---|---|
| Break through walls | Zombies from 0.55, illagers from 0.60, ravagers from 0.50 | `siegeMiningEnabled` |
| Climb ladders and vines | From 0.30 | `climbableBlocksEnabled` |
| Open wooden doors | Illagers, piglins and drowned from 0.40 | `doorOpeningEnabled` |
| Run from explosions and wardens | From 0.35 | `explosionAvoidanceEnabled` |
| Break out of boats and minecarts | All difficulties | `vehicleEscapeEnabled` |
| Seek shade at dawn | Sun-sensitive zombies and skeletons | `seekShelterEnabled` |
| Retreat when hurt | Illagers, piglins and drowned from 0.35 | None listed |

## Squad-shared

These apply to mobs in a squad with smart-family roles.

### Regroup
A squadmate that wanders off walks back toward the center of the squad.

This only happens while **nobody can see the target**. A mob that pulls ahead while chasing you keeps chasing, so a horde can follow you over a real distance.

### Investigate Last Known
Break line of sight and the squad walks to where it last saw you. It cannot see you through walls.

Since 1.4.0, every stamped mob also has **its own** memory of where it saw you. Creepers and zombies that spawned alone can now search too. Before that, they gave up.

### Call Backup
A hurt zombie, spider, piglin, hoglin or illager in a squad can call one nearby mob of the same family to join. This can happen once every 30 seconds.

The call also alerts idle squads within about 32 blocks, which come to investigate.

### Flank (Bruisers only, smart family)
Bruisers circle around to attack from the side, so they do not all line up in front of you.

### Kite + Break LOS (Marksmen and Support)
Ranged mobs back away when you close in and duck behind cover to block your view.

### Ranged Reposition
After lining up a shot, ranged attackers sidestep. Expect skeletons, pillagers and other ranged mobs to keep changing their angle.

### Retreat (intelligent humanoid mobs only, diff >=0.35)
Only illagers (Raiders), piglins and drowned retreat. Skeletons, creepers, blazes, witches, endermen, phantoms and other monsters fight to the death.

A mob retreats in any of these situations.

- It drops to 35% HP.
- Its squad is routing.
- It drops to 60% HP with no squadmates in support range.

After about 6 seconds of continuous fleeing, it turns and commits to the fight.

## Universal to all stamped mobs

### Sun Shelter (zombies and skeletons)
Sun-sensitive undead head for the nearest shade within about 10 blocks **before** they catch fire. This happens in daytime when they can see the sky and have no helmet.

Husks and Wither Skeletons inherit this goal but never use it because sunlight does not hurt them. Use `seekShelterEnabled` to turn it on or off.

### Arrow-Miss Perception
Your arrows can give you away. When one hits a block or any entity, every squad with a member within 12 blocks of the impact learns where you shot from and walks over to investigate.

A smart mob on its own in that range may attack you directly. The chance is about 14% at difficulty 0.2 and about 70% at 1.0. Endermen are excluded and still need eye contact.

### Pressure Unreachable
If you stand on a perch or another hard-to-reach spot, eligible smart mobs leap at you or press the position in other ways. They do not simply give up.

> *Mob-stack climbing was removed in 1.4.0.* It could never trigger, and it relied on walking onto another mob's head, which the game's pathfinding cannot do.

### Siege Mining (diff >=0.55 zombies, >=0.60 illagers, >=0.50 ravagers)
If these mobs have no path to you, they break through the wall in the way. To keep them out, build with **obsidian, deepslate or metal blocks**. Containers and beds are also safe. By default they can break dirt, wood, cobble, glass and wool.

All of these limits apply.

- Pathfinding must have actually failed. Mobs do not dig as a shortcut past open ground.
- The block must be in `siegeMiningBlockTag`, which defaults to `warband:siege_breakable`.
- The `mobGriefing` gamerule must allow it.
- Each breach has a maximum number of blocks.

You will see normal block-breaking cracks and hear the wall going before it breaks. Harder blocks take longer. Mobs dig the nearest block that physically stops them from moving toward you, which also works for wide mobs, fences, slabs and diagonal approaches.

**Breaches reseal themselves** after `siegeMiningRestoreSeconds` (90), unless `siegeMiningPermanent=true`.

- Anything you built in the gap is never overwritten.
- The game waits if you are standing in the space.
- Nothing returns if the structure it belonged to is gone, so you will not find floating blocks.
- A resealed block cannot be mined again for a short time, which prevents an endless loop at the same hole.

If [Zombie Break & Build](Compatibility.md) is installed, that mod handles block breaking and siege mining turns off.

### Ladder and Vine Climbing (diff >=0.30)
A mob standing on a ladder or vine climbs it. This begins early, so do not count on a ladder to protect you. Use `climbableBlocksEnabled` to turn it on or off.

### Door Opening (illagers, piglins, drowned - diff >=0.40)
These mobs open doors and shut them behind them. Zombies do not, because they break doors down, which vanilla already allows on Hard. Use `doorOpeningEnabled` to turn it on or off.

### Explosion and Warden Avoidance (diff >=0.35)
Mobs scatter from swelling creepers, lit TNT and wardens. Use `explosionAvoidanceEnabled` to turn this on or off.

### Vehicle Escape (all difficulties)
You cannot hold a hostile mob by trapping it in a boat or minecart. It breaks out at every difficulty. Use `vehicleEscapeEnabled` to turn this on or off.

### Elevated Target Hop
Melee mobs can jump at you when you are about two blocks above them, so fewer low ledges will stop them.

### Tactical Detection
You can make yourself harder for mobs to notice.

- Sneaking, invisibility and being very small reduce how far away tactical AI can reliably notice you.
- Blindness and Darkness reduce a mob's sight.
- Glowing cancels all of these penalties.

### Perception Cues - hearing whether you are hidden
Since 1.4.0, mobs make sounds that tell you whether your stealth is working.

- **Suspicious** means your concealment just saved you. The mob has line of sight and you are inside its normal range, but crouching or darkness has shortened that range. It stops, turns to look and makes a sound.
- **Alert** is a sharper sound when a mob locks on to you.
- **All-clear** is a distinct sound once nothing is hunting you any more.

Cues are limited per player, so a large squad does not make them all at once. Use `perceptionCuesEnabled` to turn them on or off.

### Tactical Barks - hearing what they intend
Mobs make a short sound when they commit to a tactic. The six sounds stand for advancing, circling, withdrawing, rallying, lunging and searching.

Each cue uses **that mob's own voice**. A creeper hisses and a zombie groans, with pitch and an added accent carrying the meaning. Tactics that already have a clear signal stay silent. Webs play a cobweb sound, siege digging shows block cracks and a breaching creeper is visibly lit.

Use `tacticalBarksEnabled` to turn barks on or off.

## Squad target sharing

A squad shares its target, but each member needs **direct line of sight** before it can attack that target. If one mob rounds a corner and loses sight of you, only the mobs that still see you keep the target. Endermen always need eye contact from a player, whatever their squad can see.

In multiplayer, the squad also remembers which players hurt its members, and that memory fades over time. It affects which visible player the squad prefers. A dogpile penalty lowers the score of anyone already targeted by several squadmates.

## Friendly fire

Mobs in the same squad or family don't damage each other, and accidental splash does not start a fight. If a creeper blast catches a zombie, the zombie does not turn on the creeper.

A deliberate attack is different. If one mob was specifically targeting the other, both drop their targets.
