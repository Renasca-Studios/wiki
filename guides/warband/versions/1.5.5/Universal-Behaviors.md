# How mobs find you

Follow these steps to lose a mob that has spotted you.

1. Put something solid between you and every pursuer.
2. Leave the last place they saw you.
3. Stay out of sight. Without another sighting, the squad can search that spot for **12 seconds**.

A nearby squad can hear the report, but passing it along doesn't restart the timer. Lone mobs can search too.

## What the alerts mean

Only the player being tracked hears these sounds and sees the particles above the mob.

| Cue | What's happening |
| --- | --- |
| Smoke and a sniff | A mob suspects you're nearby or is searching your last known position. Stay low and move away. |
| Angry particles and a sharper call | The mob has spotted you. Move behind solid cover. |

Don't wait for a message saying you're safe. The action bar no longer announces a search, a sighting or the end of a chase, and the low call at the end of a chase is gone too. Raid warnings and faction messages still appear.

Nearby players can also hear mobs signal a charge, flanking move, retreat, rally, lunge or search.

| Turn off | Server setting |
| --- | --- |
| Private search and detection cues | `perceptionCuesEnabled=false` |
| Shared tactical sounds | `tacticalBarksEnabled=false` |

## Concealment

Warband checks each mob's view separately, even when another squad member already sees you.

| What affects sight | Effect on tactical sight |
| --- | --- |
| Crouching | At most half the usual range |
| Invisibility | At most a quarter of the usual range |
| Matching mob heads and equipment that affects vanilla visibility | Count toward concealment |
| Darkness or Blindness on the mob | Can shorten its sight further |
| Glowing on you | Removes these penalties within normal range |
| A solid wall | Blocks sight, even if you're Glowing |

When several limits apply, the strictest one counts. Sight never drops below two blocks.

**Missed arrows can give you away.** When an arrow hits, nearby idle squads can investigate the shooter's position. An idle lone mob can target you if it has a clear view. A missed arrow alone won't provoke an Enderman.

## When the chase stalls

A perch or closed door may only slow them down.

| [Difficulty](Difficulty.md) | What mobs can do |
| --- | --- |
| 0.30 | Climb ladders and vines. Melee attackers can jump at low perches. |
| 0.35 | Scatter from a swelling creeper, primed TNT, a primed sulfur cube or a Warden. |
| 0.40 | Illagers, piglins and Drowned can open wooden doors and close them behind them. |

**Walls** can be breached by stranded diggers and creepers. See [Siege and repairs](Siege-and-Repairs.md).

**Boats and minecarts** won't hold a hostile forever. If it gets stuck in a stationary one, it can dismount. It can damage the vehicle only if it's empty and `minecraft:mob_griefing` is on.

**Mob traps and farms** no longer send crowded or trapped mobs after the nearest player. The mobs can still get an escape boost, and farm loot limits still apply.

## Fighting as a group

[Squad members](Squad-System.md) regroup when nobody can see the target.

**Calling for help.** Wounded zombies, spiders, piglins, hoglins and illagers can recruit a nearby ally. Squads wait 30 seconds between calls.

**Retreating.** From difficulty 0.35, piglins, Drowned and eligible illagers can retreat at 35% health, or at 60% if isolated. Losing a leader also gives them a reason to flee.

Be careful if you give chase. After roughly six seconds of continuous retreat they turn to fight. Active raiders skip this retreat.
