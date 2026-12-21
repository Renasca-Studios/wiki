# Universal Behaviors

Cross-cutting behaviors any qualifying mob can get, regardless of family.

## Squad-shared

These apply to any in-squad mob (smart-family roles):

### Regroup
A wandering squadmate paths back toward the squad center. Prevents the squad from splintering across a chase.

Cohesion only applies while **nobody can see the target**. A member that has pulled ahead during a fight is pressing the attack, not straying - regrouping mid-chase used to drag pursuers back toward the group, so hordes never followed a player any real distance.

### Investigate Last Known
After losing sight of the target, the squad walks toward the spot they last saw the player. Keeps pressure on without granting wallhack vision.

Since 1.4.0 every stamped mob also keeps **its own** sighting memory, so mobs that never form squads - creepers, and any zombie spawned alone - can search too. Previously they had no memory at all and simply gave up.

### Call Backup
Hurt squad mobs of certain families (zombies, spiders, piglins, hoglins, illagers) can call in one nearby same-family mob to join the squad. Throttled to once per 30 seconds. The call also broadcasts distress to idle squads within ~32 blocks, who path in to investigate via their existing last-known logic.

### Flank (Bruisers only, smart family)
Bruisers swing around to attack from off-axis instead of all stacking on the centerline.

### Kite + Break LOS (Marksmen and Support)
Ranged mobs back off when the player closes, and duck behind cover to interrupt sightlines.

### Ranged Reposition
Ranged attackers sidestep after lining up shots instead of staying planted. This makes skeletons, pillagers, and other ranged mobs harder to lock into one angle.

### Retreat (intelligent humanoid mobs only, diff >=0.35)
Restricted to illagers (Raiders), piglins, and drowned. Other monsters (skeletons, creepers, blazes, witches, endermen, phantoms, etc.) fight to the death. Triggers at 35% HP, while the squad is routing, **or** at 60% HP when no squadmates are in support range (pre-emptive pull). Leashed: after ~6 seconds of continuous fleeing the mob commits.

## Universal to all stamped mobs

### Sun Shelter (zombies and skeletons)
Predictive: at daytime with sky visible and no helmet, sun-sensitive undead path to the nearest shaded tile within ~10 blocks **before** they catch fire. Husks and Wither Skeletons inherit the goal but never trigger it (not sun-sensitive). Toggle: `seekShelterEnabled`.

### Arrow-Miss Perception
When a player's arrow strikes (hits a block or any entity), every squad with a member within 12 blocks of the impact has its last-known position set to the shooter's location - the squad walks over to investigate. Solo smart mobs in range may aggro on the shooter directly, gated by their difficulty (~14% chance at diff 0.2, ~70% at diff 1.0).

Endermen are excluded from solo aggro - they still require eye contact.

### Pressure Unreachable
When the target is on a vertical or hard-to-reach perch, eligible smart mobs leap or otherwise press the position instead of giving up.

> *Mob-stack climbing was removed in 1.4.0.* It could never fire, and it tried to pathfind onto another mob's head, which the game cannot do.

### Siege Mining (diff >=0.55 zombies, >=0.60 illagers, >=0.50 ravagers)
When a target genuinely cannot be pathed to, diggers break through the wall in the way. Narrow on purpose:

- only when pathfinding has actually failed, never as a shortcut past open ground,
- only blocks in the `siegeMiningBlockTag` (default `warband:siege_breakable`),
- respects the `mobGriefing` gamerule,
- capped blocks per breach, and digging shows real block-break cracks so a wall is always heard going before it goes.

The block chosen is the one that genuinely blocks the mob: its hitbox is swept toward the target and the nearest block whose collision actually gets in the way is broken, so wide mobs, fences, slabs and diagonal approaches all resolve correctly. Dig time scales with block hardness, so soft cover gives way quickly and tough cover costs real time.

If [Zombie Break & Build](Compatibility.md) is installed, siege mining stands down and that mod owns block breaking instead.

**Breaches reseal themselves** after `siegeMiningRestoreSeconds` (90) unless `siegeMiningPermanent=true`. A reseal never overwrites anything you built in the gap, waits rather than materialising a block inside you, and is skipped entirely if the structure it belonged to is gone - so a dismantled pillar never sprouts a floating block. A resealed block is also briefly immune to being mined again, so a standoff cannot loop between the same hole being dug and refilled forever.

The default tag is the counterplay: dirt, wood, cobble, glass and wool are breakable, while **obsidian, deepslate, metal blocks, containers and beds are not**. Reinforcing a wall genuinely works.

### Ladder and Vine Climbing (diff >=0.30)
A mob standing on a climbable goes up it. Unlocks early on purpose - using a ladder is not clever, it is the baseline expectation that a mob understands what it is touching. Toggle: `climbableBlocksEnabled`.

### Door Opening (illagers, piglins, drowned - diff >=0.40)
The intelligent-humanoid set works a door handle and shuts it behind them. Zombies are excluded deliberately: breaking the door down is their signature, and vanilla already grants it on Hard. Toggle: `doorOpeningEnabled`.

### Explosion and Warden Avoidance (diff >=0.35)
Mobs scatter from swelling creepers, lit TNT and wardens instead of walking into the blast. Toggle: `explosionAvoidanceEnabled`.

### Vehicle Escape (all difficulties)
A hostile parked in a boat or minecart breaks out. Not difficulty-gated - being trapped in a vehicle is an exploit at every difficulty, not a challenge smart mobs earn their way out of. Toggle: `vehicleEscapeEnabled`.

### Elevated Target Hop
Melee mobs can jump at targets about two blocks above them, reducing the number of cheap ledges that completely shut down pursuit.

### Tactical Detection
Tactical sight respects visibility conditions. Blindness and Darkness reduce mob sight; invisibility, sneaking, and very small targets reduce how far tactical AI can reliably notice a target. Glowing overrides those penalties.

### Perception Cues - hearing whether you are hidden
Those detection penalties used to be completely invisible, so nobody knew stealth existed. Since 1.4.0 mobs express the three states:

- **Suspicious** - when concealment is the *only* reason a mob cannot see you (you are in its line of sight and inside its normal range, but crouching or darkness has cut that range short), it stops, turns to look, and sounds off. This fires precisely when your stealth saved you.
- **Alert** - a sharper cue when it actually locks on.
- **All-clear** - a distinct sound once nothing is hunting you any more. This is the half that makes hiding *playable*: without it you never learn you got away.

Cues are throttled per player, not per mob, so a large squad does not produce a chorus. Toggle: `perceptionCuesEnabled`.

### Tactical Barks - hearing what they intend
When a mob commits to a tactic it makes a short sound saying which *kind* of thing it is about to do: advancing, circling, withdrawing, rallying, lunging, or searching. Six families rather than one cue per tactic, because thirty distinct noises is not a vocabulary.

Every cue is spoken in **that mob's own voice** - a creeper hisses, a zombie groans - with pitch and a layered accent carrying the meaning. Tactics that already announce themselves stay silent: webs play a cobweb cue, siege digging shows block cracks, a breaching creeper is a lit creeper. Toggle: `tacticalBarksEnabled`.

## Squad target sharing

A squad's target is shared via the blackboard, but each member must have **direct line of sight** to adopt it. The squad isn't omniscient - if a member rounds a corner and loses sight, only the still-seeing members keep the target. Endermen always require eye-contact from players regardless of squad sight.

In multiplayer, squads also keep a decaying threat memory for players who damage members. Threat affects which visible player the squad prefers, while a dogpile penalty reduces the score for players already being targeted by several squadmates.

## Friendly fire

Same-squad and same-family allies don't damage each other. If a creeper blasts a zombie next to it, the zombie doesn't aggro on the creeper. Intentional hits (the attacker was specifically targeting the victim) still drop both targets; collateral splash doesn't.
