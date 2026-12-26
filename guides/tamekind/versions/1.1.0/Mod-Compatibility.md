# Mod compatibility

## Adding a species

A modded species needs to extend Minecraft's `Animal` class and belong to `tamekind:managed`. Use a [datapack](Datapack-Tags.md) to opt it in. A creature extending `PathfinderMob` directly does not receive these goals.

| Goal | Entity type tag |
| --- | --- |
| Add a solitary animal | `tamekind:managed` |
| Add a herd animal | `tamekind:herdable` |
| Add a mount | `tamekind:mounts` |
| Allow a managed species to eat grass | `tamekind:grazers` |
| Exclude a species | `tamekind:disabled` |
| Make sheep fear a predator | `tamekind:predators_of/minecraft/sheep` |

The default managed tag includes herd animals and mounts. A predator can frighten prey without being managed. Only wolves and foxes receive Tamekind hunting goals.

For modded pasture blocks, cover or ponds, use [block tags](Datapack-Tags.md#block-tags).

## Seasons and raids

[Serene Seasons](https://modrinth.com/mod/serene-seasons) can supply the season. Winter encourages shelter, spring extends grazing and heat-sensitive species seek summer shade. Check `/tamekind season`.

Active raiders count as threats. Nearby raids can send pasture animals to shelter with or without Warband.

## Other animal mods

Run `/tamekind goals` beside the affected animal. Two goals competing for the same action can block one another. Check which one is running, then try disabling the overlapping Tamekind feature in [settings](Configuration.md).
