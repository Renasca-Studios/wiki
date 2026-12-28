# Mod compatibility

You can give many modded animals Tamekind behavior with a [datapack](Datapack-Tags.md). This page also covers seasons, raids and conflicts with other animal mods.

## Adding a species

Check that the creature extends Minecraft's `Animal` class. One that extends `PathfinderMob` directly does not receive these goals.

Then add it to the tag that matches what you want. A species must belong to `tamekind:managed` to receive Tamekind behavior. The default managed tag already includes herd animals and mounts.

| Goal | Entity type tag |
| --- | --- |
| Add a solitary animal | `tamekind:managed` |
| Add a herd animal | `tamekind:herdable` |
| Add a mount | `tamekind:mounts` |
| Allow a managed species to eat grass | `tamekind:grazers` |
| Exclude a species | `tamekind:disabled` |
| Make sheep fear a predator | `tamekind:predators_of/minecraft/sheep` |

A predator can frighten prey without being managed. Only wolves and foxes receive Tamekind hunting goals.

For modded pasture blocks, cover or ponds, use [block tags](Datapack-Tags.md#block-tags).

## Seasons and raids

[Serene Seasons](https://modrinth.com/mod/serene-seasons) can supply the season. Run `/tamekind season` to check the current one.

| Season | What animals do |
|---|---|
| Winter | Shelter is encouraged |
| Spring | Grazing lasts longer |
| Summer | Heat-sensitive species seek shade |

Active raiders count as threats. Nearby raids can send pasture animals to shelter with or without Warband.

## Other animal mods

Two goals competing for the same action can block one another. If an animal acts strangely with another mod installed, find the overlap.

1. Stand beside the affected animal and run `/tamekind goals`.
2. Check which of the competing goals is running.
3. Try disabling the overlapping Tamekind feature in [settings](Configuration.md).
