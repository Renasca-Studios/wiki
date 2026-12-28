# Troubleshooting

Find the problem you are seeing below. The `/tamekind` [commands](Commands.md) used here need Game Master permissions.

## An animal ignores the herd

First check whether it is named, leashed, mounted, breeding or tamed. Those animals skip movement by default.

If it is none of these, work through the following checks.

1. Stand beside it and run `/tamekind dump`. Check movement status, simulation tier and herd size. Most behaviors require `FULL` simulation.
2. Run `/tamekind config` and `/tamekind profile` to see which features are active.
3. For a modded species, check the [managed and herdable tags](Datapack-Tags.md#entity-tags).
4. Run `/tamekind goals`. Look for running goals that already control movement, including goals from other mods.

## Feeding gives no trust

The feed was probably rejected. A rejected feed costs no food, so check whether the item left your hand.

- An adult in love or on cooldown cannot start another breeding timer. Wait and try again.
- Crowd limits can refuse the feed.
- Optional body condition rules can also refuse it.

Run `/tamekind trust` before and after an accepted feed to confirm the change.

## Chickens stopped laying

Check `requireChickenNest`. It defaults to `false`, so chickens normally need no nest. If it is enabled, put hay or leaves below or directly beside each adult chicken. Poplar leaves count.

## An animal sounds hurt or changes size

**Sounds.** A higher-pitched call can be an alert. Enable `debugLogs` to identify real damage sources. Wild wolves may hunt sheep, chickens and rabbits.

**Size.** Growth, inherited size and herd leadership can all affect it. Use `/tamekind dump` to compare base and final scale. If you set a custom base, allow about a second for the size modifier to clear.

## Crops or pens take damage

Stampedes only damage crops when both `stampedeCropDamageEnabled=true` and `minecraft:mob_griefing` are on. Turn either one off to stop it.

For pens, check the enclosure for an open route. Then compare the behavior with `panicEnabled=false`.

## A large farm slows down

Run `/tamekind list` near the farm.

| What you see | Try |
|---|---|
| Most animals run at `FULL` | Lower `fullAiRange` |
| Slowdowns during rain | Reduce `shelterSearchRadius` or `shelterVerticalRadius` |

See [accepted limits](Configuration.md#accepted-values) before choosing a value.

## Settings did not change

Run `/tamekind reload` after saving the file. A failed reload keeps the old settings. Correct the reported key and try again.

## Reporting a problem

Include these details when you describe the problem.

- Game and mod versions
- Species
- Settings
- Relevant command output
- Steps to reproduce it
