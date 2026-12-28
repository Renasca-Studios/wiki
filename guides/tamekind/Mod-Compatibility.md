# Mod compatibility

You can add animals from other mods with a [datapack](Datapack-Tags.md). If another mod already changes how an animal behaves, [check for competing goals](#other-animal-mods).

## Adding a species

The species must extend Minecraft's `Animal` class and belong to `tamekind:managed`. A creature that extends `PathfinderMob` directly does not receive these goals.

Choose the tag that matches what you want.

| Goal | Entity type tag |
| --- | --- |
| Add a solitary animal | `tamekind:managed` |
| Add a herd animal | `tamekind:herdable` |
| Add a mount | `tamekind:mounts` |
| Allow a managed species to eat grass | `tamekind:grazers` |
| Exclude a species | `tamekind:disabled` |
| Make sheep fear a predator | `tamekind:predators_of/minecraft/sheep` |

Herd animals and mounts are already included in the default managed tag, so you don't need to add them twice.

A predator can frighten prey without being managed. Only wolves and foxes receive Tamekind hunting goals.

For modded pasture blocks, cover or ponds, use [block tags](Datapack-Tags.md#block-tags).

## Seasons and raids

[Serene Seasons](https://modrinth.com/mod/serene-seasons) can supply the season. Run `/tamekind season` to check the current one.

| Season | Effect on animals |
| --- | --- |
| Spring | Grazing lasts longer |
| Summer | Heat-sensitive species seek shade |
| Winter | Animals are encouraged to shelter |

Active raiders count as threats. Nearby raids can send pasture animals to shelter with or without Warband.

## Other animal mods

Two goals competing for the same action can block one another. If an animal acts oddly with another mod installed:

1. Stand beside it and run `/tamekind goals`.
2. Check which of the competing goals is running.
3. Try disabling the overlapping Tamekind feature in [settings](Configuration.md).
