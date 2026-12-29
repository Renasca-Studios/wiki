# How mobs find you

To shake off a chase, do two things.

1. Break line of sight with something solid.
2. Leave the last place they saw you.

A squad can search that spot for **12 seconds** without another sighting. A nearby squad can hear the report too, but passing it along doesn't restart the timer. Lone mobs can also search.

## What the alerts mean

These sounds and particles are private. Only the player being tracked hears them and sees the particles above the mob.

| Cue | What's happening |
| --- | --- |
| Smoke and a sniff | A mob suspects you're nearby or is searching your last known position. Stay low and move away. |
| Angry particles and a sharper call | The mob has spotted you. Move behind solid cover. |

The action bar doesn't announce a search, a sighting or the end of a chase, and no sound marks the end of one. Raid warnings and faction messages still appear.

Everyone nearby can hear mobs signal a charge, flanking move, retreat, rally, lunge or search. The two kinds of cue have separate switches.

- `perceptionCuesEnabled=false` disables the private cues.
- `tacticalBarksEnabled=false` silences the shared ones.

## Concealment

Crouch, and stay behind solid blocks where you can. Each mob needs its own view of you, even when another squad member already sees you.

- **Crouching** cuts tactical sight to at most half the usual range.
- **Invisibility** cuts it to at most a quarter.
- **Matching mob heads** count, as does equipment that affects vanilla visibility.
- **Darkness or Blindness** on the mob can shorten its sight further.

The strictest limit applies, with a two-block minimum. Glowing removes these penalties within normal range, but a solid wall still blocks sight.

**Missed arrows can give you away.** When an arrow hits, nearby idle squads can investigate the shooter's position. An idle lone mob with a clear view can pick you as its target. A missed arrow alone won't provoke an Enderman.

## When the chase stalls

A door, a ladder or a low perch may not stop them.

- From [difficulty](Difficulty.md) 0.30, mobs can climb ladders and vines. Melee attackers can jump at low perches.
- From 0.35, mobs can scatter from a swelling creeper, primed TNT, a primed sulfur cube or a Warden.
- From 0.40, illagers, piglins and Drowned can open wooden doors and close them behind them.
- Stranded diggers and creepers can try to breach walls. See [Siege and repairs](Siege-and-Repairs.md).

### Trapped mobs

A hostile stuck in a stationary boat or minecart can dismount. It can damage the vehicle only if it's empty and `minecraft:mob_griefing` is on.

Crowded or trapped mobs can get an escape boost. Trapping them won't make them target the nearest player. [Farm checks](Multiplayer.md#fighting-near-a-teammate) can pause Warband's bonuses, but trapped mobs keep their ordinary drops and XP.

## Fighting as a group

[Squad members](Squad-System.md) regroup when nobody can see the target.

**Calling for help.** Wounded zombies, spiders, piglins, hoglins and illagers can recruit a nearby ally. Squads wait 30 seconds between calls.

**Retreating.** From difficulty 0.35, piglins, Drowned and eligible illagers can retreat at 35% health, or at 60% if isolated. Losing a leader also gives them a reason to flee. After roughly six seconds of continuous retreat they turn to fight, so be careful when you give chase. Active raiders skip this retreat.
