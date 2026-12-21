# How mobs find you

If you're spotted, break line of sight and leave the last place they saw you. The squad can search that spot for **12 seconds** without another sighting. A nearby squad can hear the report, but passing it along doesn't restart the timer. Lone mobs can search too.

## What the alerts mean

| Action bar | What's happening |
| --- | --- |
| A mob is searching for you | You're in sight and within normal range, but concealment kept the mob from spotting you. Stay low or take cover. |
| A mob spotted you | The mob acquired you as a target. Move behind solid cover. |
| You lost your pursuers | The chase ended. Moving into sight again can restart it. |

These sounds and messages are private to each player. To disable them, set `perceptionCuesEnabled=false`. Nearby players can still hear mobs signal a charge, flanking move, retreat, rally, lunge or search. Use `tacticalBarksEnabled=false` to silence those shared cues.

## Concealment

Warband checks each mob's view, even when another squad member already sees you. Matching mob heads and equipment that affects vanilla visibility count. Crouching cuts tactical sight to at most half the usual range. Invisibility cuts it to at most a quarter. Darkness or Blindness on the mob can shorten it further.

The strictest limit applies, with a two-block minimum. Glowing removes these penalties within normal range. A solid wall still blocks sight.

**Missed arrows can give you away.** When an arrow hits, nearby idle squads can investigate the shooter's position. An idle lone mob can pick you as its target if it has a clear view. A missed arrow alone won't provoke an Enderman.

## When the chase stalls

- At [difficulty](Difficulty.md) 0.30, mobs can climb ladders and vines. Melee attackers can jump at low perches.
- At 0.35, mobs can scatter from a swelling creeper, primed TNT, a primed sulfur cube or a Warden.
- At 0.40, illagers, piglins and Drowned can open wooden doors and close them behind them.
- If a hostile gets stuck in a stationary boat or minecart, it can dismount. It can damage the vehicle only if it's empty and `minecraft:mob_griefing` is on.
- Stranded diggers and creepers can try to breach walls. See [Siege and repairs](Siege-and-Repairs.md).

## Fighting as a group

[Squad members](Squad-System.md) regroup when nobody can see the target. Wounded zombies, spiders, piglins, hoglins and illagers can recruit a nearby ally. Squads wait 30 seconds between calls.

At difficulty 0.35 and above, piglins, Drowned and eligible illagers can retreat at 35% health, or at 60% if isolated. Losing a leader also gives them a reason to flee. After roughly six seconds of continuous retreat they turn to fight. Active raiders skip this retreat.
