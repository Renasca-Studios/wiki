# Troubleshooting

## An animal ignores the herd

1. Stand beside it and run `/tamekind dump`. These [commands](Commands.md) need Game Master permissions. Check movement status, simulation tier and herd size.
2. Named, leashed, mounted, breeding and tamed animals skip movement by default. Most behaviors require `FULL` simulation.
3. Check `/tamekind config` and `/tamekind profile`. For modded species, check [managed and herdable tags](Datapack-Tags.md#entity-tags).
4. Run `/tamekind goals`. Look for running goals that already control movement, including goals from other mods.

## Feeding gives no trust

An adult in love or on cooldown cannot start another breeding timer. Check crowd limits and optional body condition rules. A rejected feed costs no food. Use `/tamekind trust` before and after an accepted feed.

## Chickens stopped laying

Check `requireChickenNest`. It defaults to `false`. If enabled, put hay or leaves below or directly beside each adult chicken. Poplar leaves count.

## An animal sounds hurt or changes size

A higher-pitched call can be an alert. Enable `debugLogs` to identify real damage sources. Wild wolves may hunt sheep, chickens and rabbits.

Use `/tamekind dump` to compare base and final scale. Growth, inherited size and herd leadership can affect the result. If you set a custom base, allow about a second for the size modifier to clear.

## Crops or pens take damage

Stampede crop damage requires both `stampedeCropDamageEnabled=true` and `minecraft:mob_griefing`. Check the enclosure for an open route and compare the behavior with `panicEnabled=false`.

## A large farm slows down

Run `/tamekind list` near the farm. If most animals run at `FULL`, try lowering `fullAiRange`. For slowdowns during rain, reduce `shelterSearchRadius` or `shelterVerticalRadius`. See [accepted limits](Configuration.md#accepted-values).

## Settings did not change

Run `/tamekind reload`. A failed reload keeps the old settings. Correct the reported key and try again.

Describe the problem with game and mod versions, species, settings, relevant command output and steps to reproduce.
