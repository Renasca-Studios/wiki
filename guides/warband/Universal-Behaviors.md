# How mobs find you

If you're spotted, break line of sight and leave the last place they saw you. The squad can search that spot for **12 seconds** without another sighting. A nearby squad can hear the report, but passing it along doesn't restart the timer. Lone mobs can search too.

## What the alerts mean

Only the player being tracked hears these sounds and sees the particles above the mob.

| Cue | What's happening |
| --- | --- |
| Smoke and a sniff | A mob suspects you're nearby or is searching your last known position. Stay low and move away. |
| Angry particles and a sharper call | The mob has spotted you. Move behind solid cover. |

The action bar no longer announces a search, a sighting or the end of a chase. The low call at the end of a chase is gone too. Raid warnings and faction messages still appear.

Set `perceptionCuesEnabled=false` to disable private cues. Nearby players can still hear mobs signal a charge, flanking move, retreat, rally, lunge or search. Use `tacticalBarksEnabled=false` to silence those shared cues.

## Concealment

Warband checks each mob's view, even when another squad member already sees you. Matching mob heads and equipment that affects vanilla visibility count. Crouching cuts tactical sight to at most half the usual range. Invisibility cuts it to at most a quarter. Darkness or Blindness on the mob can shorten it further.

The strictest limit applies, with a two-block minimum. Glowing removes these penalties within normal range. A solid wall still blocks sight.

**Missed arrows can give you away.** When an arrow hits, nearby idle squads can investigate the shooter's position. An idle lone mob can pick you as its target if it has a clear view. A missed arrow alone won't provoke an Enderman.

## When the chase stalls

- At [difficulty](Difficulty.md) 0.30, mobs can climb ladders and vines. Melee attackers can jump at low perches.
- At 0.35, mobs can scatter from a swelling creeper, primed TNT, a primed sulfur cube or a Warden.
- At 0.40, illagers, piglins and Drowned can open wooden doors and close them behind them.
- If a hostile gets stuck in a stationary boat or minecart, it can dismount. It can damage the vehicle only if it's empty and `minecraft:mob_griefing` is on.
- Crowding or trapping mobs no longer sends them after the nearest player. They can still get an escape boost, and farm loot limits still apply.
- Stranded diggers and creepers can try to breach walls. See [Siege and repairs](Siege-and-Repairs.md).

> **Private preview for Minecraft 26.3 (1.5.6)**
>
> [Farm checks](Multiplayer.md#fighting-near-a-teammate) can pause Warband’s bonuses. Trapped mobs keep their ordinary drops and XP.

## Fighting as a group

[Squad members](Squad-System.md) regroup when nobody can see the target. Wounded zombies, spiders, piglins, hoglins and illagers can recruit a nearby ally. Squads wait 30 seconds between calls.

At difficulty 0.35 and above, piglins, Drowned and eligible illagers can retreat at 35% health, or at 60% if isolated. Losing a leader also gives them a reason to flee. After roughly six seconds of continuous retreat they turn to fight. Active raiders skip this retreat.
