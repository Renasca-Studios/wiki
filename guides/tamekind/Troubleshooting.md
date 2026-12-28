# Troubleshooting

Find the problem that matches what you see. The `/tamekind` [commands](Commands.md) on this page need Game Master permissions.

## An animal ignores the herd

First check whether it is named, leashed, mounted, breeding or tamed. These animals skip Tamekind movement by default.

If none of those apply:

1. Stand beside the animal and run `/tamekind dump`. Check its movement status, simulation tier and herd size. Most behaviors require `FULL` simulation.
2. Run `/tamekind config` and `/tamekind profile` to see whether herding is on.
3. For a modded species, check the [managed and herdable tags](Datapack-Tags.md#entity-tags).
4. Run `/tamekind goals`. Look for running goals that already control movement, including goals from other mods.

## Feeding gives no trust

The animal probably rejected the feed. A rejected feed costs no food and earns no trust.

- An adult in love or on cooldown cannot start another breeding timer.
- The pen may have reached its crowd limit, if `breedingCrowdControlEnabled` is on.
- The animal may be too worn to breed, if `conditionEnabled` is on.

To confirm that trust is working, run `/tamekind trust` before and after an accepted feed.

## Chickens stopped laying

Check `requireChickenNest`. It defaults to `false`, which lets chickens lay without a nest.

If it is enabled, put hay or leaves below or directly beside each adult chicken. Poplar leaves count.

## An animal sounds hurt or changes size

**Sounds.** A higher-pitched call can be an alert. Enable `debugLogs` to identify real damage sources. Wild wolves may hunt sheep, chickens and rabbits.

**Size.** Growth, inherited size and herd leadership can all affect an animal's scale. Run `/tamekind dump` to compare its base and final scale. If you set a custom base, allow about a second for the size modifier to clear.

## Crops or pens take damage

A stampede can only damage crops when both `stampedeCropDamageEnabled=true` and `minecraft:mob_griefing` are on. Turn either one off to stop it.

If animals are getting out, check the enclosure for an open route. Set `panicEnabled=false` and compare the behavior to see whether panic is the cause.

## A large farm slows down

Run `/tamekind list` near the farm.

| What you notice | What to try |
| --- | --- |
| Most animals run at `FULL` | Lower `fullAiRange` |
| Slowdowns during rain | Reduce `shelterSearchRadius` or `shelterVerticalRadius` |

Check the [accepted limits](Configuration.md#accepted-values) before changing a value.

## Settings did not change

Run `/tamekind reload` after saving the file. If the reload fails, your old settings stay active. Correct the reported key and try again.

## Reporting a problem

Include these details.

- Game and mod versions
- The species affected
- Your settings
- Relevant command output
- Steps to reproduce the problem
