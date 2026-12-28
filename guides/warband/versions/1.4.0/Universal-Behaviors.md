# Universal Behaviors

Many Warband mobs share the same tricks. They can search for you, call for help, dig through weak walls and react to arrows. Some behaviors need a squad, a certain type of mob or a minimum difficulty, shown below as `diff` on a scale from 0.0 to 1.0.

| What you want to know | Short answer |
|-----------------------|--------------|
| Will my walls hold? | Obsidian, deepslate and metal blocks stop siege digging. Dirt, wood, cobble, glass and wool don't. |
| Will a dug-out wall come back? | Yes, after 90 seconds by default. |
| Can mobs open my door? | Illagers, piglins and drowned can open wooden doors from difficulty 0.40. Iron doors stay shut. |
| Can I hide? | Yes. Crouching, darkness and invisibility shorten the distance at which mobs notice you. Listen for the all-clear. |
| Is a ladder or a two-block ledge safe? | Not reliably. Mobs can climb ladders and vines from difficulty 0.30, and melee mobs can jump at targets about two blocks up. |
| Do boats and minecarts trap mobs? | No. Hostile mobs break out at every difficulty. |

## Squad-shared

These behaviors apply to mobs from the smart families while they are in a squad. Some belong only to certain roles or families.

### Regroup
A squadmate that wanders off heads back toward the center of the squad.

This only happens while **nobody can see the target**. If one mob gets ahead while chasing you, it keeps attacking. Regrouping used to pull pursuers back in the middle of a chase, which stopped hordes from following players any real distance.

### Investigate Last Known
Break line of sight and the squad walks to the place it last saw you. It doesn't know where you went after that.

Since 1.4.0, every stamped mob also remembers **its own** last sighting. Creepers, which never form squads, and zombies that spawned alone can now search for you. Before 1.4.0 they had no memory and gave up.

### Call Backup
A hurt zombie, spider, piglin, hoglin or illager in a squad can call one nearby mob of the same family to join. This can happen at most once every 30 seconds.

The call also alerts idle squads within about 32 blocks. They come to investigate the last known position.

### Flank (Bruisers only, smart family)
Bruisers circle around and attack from the side, so expect them to spread out instead of lining up in front of you.

### Kite + Break LOS (Marksmen and Support)
Ranged mobs back away when you close in and duck behind cover to break your line of sight.

### Ranged Reposition
Skeletons, pillagers and other ranged attackers sidestep after lining up shots. You can't count on them staying at one angle.

### Retreat (intelligent humanoid mobs only, diff >=0.35)
Only illagers (Raiders), piglins and drowned retreat. They do so in any of these situations.

- Their health drops to 35%.
- Their squad is routing.
- Their health drops to 60% and no squadmates are in support range.

After about 6 seconds of continuous fleeing, the mob commits to the fight. Other monsters, including skeletons, creepers, blazes, witches, endermen and phantoms, fight to the death.

## Universal to all stamped mobs

These behaviors don't require a squad. Check each heading for mob types and minimum difficulty.

### Sun Shelter (zombies and skeletons)
In daytime, sun-sensitive undead under open sky look for shade **before** they catch fire. They head for the nearest shaded spot within about 10 blocks unless they are wearing a helmet.

Husks and Wither Skeletons have the same goal but never use it because sunlight doesn't hurt them. The setting is `seekShelterEnabled`.

### Arrow-Miss Perception
Your arrows can give you away when they hit a block or any entity. Every squad with a member within 12 blocks of the impact learns where you shot from and walks over to investigate.

Smart mobs on their own in that range may target you directly. The chance rises with their difficulty, from about 14% at 0.2 to about 70% at 1.0. Endermen never do this on their own. They still need eye contact.

### Pressure Unreachable
Standing on a tall or awkward perch won't always make mobs give up. Eligible smart mobs leap at you or find another way to press your position.

> *Mob-stack climbing was removed in 1.4.0.* It could never trigger because it asked mobs to path onto another mob's head, which the game cannot do.

### Siege Mining (diff >=0.55 zombies, >=0.60 illagers, >=0.50 ravagers)
If these mobs have no path to you, they can dig through the wall in the way. Reinforcing that wall works.

| Can be broken by default | Holds by default |
|--------------------------|------------------|
| Dirt, wood, cobble, glass and wool | Obsidian, deepslate, metal blocks, containers and beds |

Several limits apply.

- Mobs dig only after pathfinding has failed. They won't use it as a shortcut when open ground leads to you.
- They break only blocks in the tag set by `siegeMiningBlockTag`, which defaults to `warband:siege_breakable`.
- They respect the `mobGriefing` gamerule.
- Each breach has a block limit.
- Digging shows normal block-breaking cracks, and you can hear a wall going before it breaks.

**Breaches reseal themselves** after `siegeMiningRestoreSeconds`, which is 90 by default. Set `siegeMiningPermanent=true` to leave them open.

Resealing never overwrites something you built in the gap. If you are standing there, it waits. If the rest of the structure is gone, it is skipped, so a pillar you took down won't leave a floating block.

### Ladder and Vine Climbing (diff >=0.30)
A mob standing on a ladder, vine or other climbable block can climb it. This starts at a low difficulty because using a ladder is treated as basic mob behavior. The setting is `climbableBlocksEnabled`.

### Door Opening (illagers, piglins, drowned - diff >=0.40)
These mobs open wooden doors and shut them behind them. They can't open iron doors.

Zombies are left out on purpose. They break doors down, which vanilla already allows on Hard. The setting is `doorOpeningEnabled`.

### Explosion and Warden Avoidance (diff >=0.35)
Mobs scatter from swelling creepers, lit TNT and wardens, so don't expect them to walk into the blast. The setting is `explosionAvoidanceEnabled`.

### Vehicle Escape (all difficulties)
A hostile mob stuck in a boat or minecart breaks out. This works at every difficulty because trapping mobs in vehicles is treated as an exploit. The setting is `vehicleEscapeEnabled`.

### Elevated Target Hop
Melee mobs can jump at a target about two blocks above them. Fewer low ledges will stop a chase completely.

### Tactical Detection
Several conditions make you harder for tactical AI to notice.

| Condition | Effect |
|-----------|--------|
| Blindness or Darkness | Mob sight is reduced |
| The target is invisible, sneaking or very small | It can be noticed reliably only from a shorter distance |
| The target is Glowing | The penalties above are overridden |

### Perception Cues - hearing whether you are hidden
Since 1.4.0, you can hear whether your stealth is working.

| Cue | What the mob does | What it means for you |
|-----|-------------------|-----------------------|
| **Suspicious** | Stops, turns to look and makes a sound | You are in its line of sight and normal range. Crouching or darkness is the *only* reason it can't see you. |
| **Alert** | Makes a sharper sound | It has locked on to you. |
| **All-clear** | Makes a distinct sound | Nothing is hunting you any more. You got away. |

Cues are limited per player, so a large squad won't all sound off at once. The setting is `perceptionCuesEnabled`.

### Tactical Barks - hearing what they intend
A mob makes a short sound when it commits to a tactic. The sound tells you which of six things it is about to do.

- Advance
- Circle
- Withdraw
- Rally
- Lunge
- Search

Each mob uses **its own voice**, so a creeper hisses and a zombie groans. Listen to the pitch and the added accent to tell the tactics apart. There are only six types because a different noise for each of about thirty tactics would be too much to learn.

Tactics with an obvious warning have no extra bark. Webs play a cobweb sound, siege digging shows block cracks and a breaching creeper is already lit. The setting is `tacticalBarksEnabled`.

## Squad target sharing

Squadmates share a target, but each one needs **direct line of sight** before it can go after you. If a member rounds a corner and loses you, only those that can still see you keep the target. Endermen always need eye contact with a player, whatever the squad can see.

In multiplayer, squads also remember which players hurt their members. That threat fades over time and affects which visible player they prefer. A player already targeted by several squadmates gets a lower score, which helps stop the whole squad from piling onto one person.

## Friendly fire

Mobs in the same squad or family don't damage each other. If a creeper's blast catches a nearby zombie, the zombie won't turn on the creeper.

If one ally deliberately targets and hits another, both drop their targets. Accidental splash doesn't cause this.
