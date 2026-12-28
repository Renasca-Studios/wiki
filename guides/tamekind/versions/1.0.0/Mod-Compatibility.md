# Mod Compatibility

**Most animal mods work with no setup.** If a modded animal extends vanilla's `Animal` class, Tamekind gives it the new behaviour automatically. Some features, such as herding, need a datapack tag.

## Works with no action

**Modded animals that extend `Animal`** get the full goal set, memory and level-of-detail system. This covers most animal mods.

You can connect other modded content with tags, without code in either mod.

- **Blocks** for grazing, shelter or drinking go in the [block tags](Datapack-Tags.md).
- **Predators and prey** go in `tamekind:predators_of/<prey>`. Prey will flee from any predator you list. Hunting only works for wolves and foxes, as explained [below](#needs-code-and-why).

## Auto-detected

Tamekind responds to these when they are present. Neither is required.

| Mod | What changes |
|---|---|
| **[Serene Seasons](https://modrinth.com/mod/serene-seasons)** | Winter triggers shelter-seeking even in clear weather, spring extends grazing, summer keeps heat-sensitive species in shade all day |
| **Warband / vanilla raids** | An active raid within 32 blocks pulls pasture animals into shelter, and active raiders count as direct threats |

## Needs a tag

| Situation | Fix |
|---|---|
| A modded animal should herd | add its type to `tamekind:herdable` |
| A modded animal should never be touched by Tamekind | add it to `tamekind:disabled` |
| A modded animal is a mount | add it to `tamekind:mounts` |
| A modded predator should hunt vanilla prey | add it to `tamekind:predators_of/<prey>` |

The last fix makes prey flee from the modded predator. The predator also needs code before it will hunt.

Put these entries in **your own** datapack or mod. Set `"replace": false` in the file and `"required": false` on each entry. The second setting lets the tag load even when the mod that adds the animal is not installed.

## Needs code, and why

Tags cannot solve these two cases.

- **A modded predator that should hunt.** Tamekind adds the hunting goal in `registerGoals` separately for wolves and foxes. Any other predator needs a mixin. Until Tamekind adds one, prey will flee from a modded wolf-like animal but it will not hunt them.
- **A creature that extends `PathfinderMob` directly.** Tamekind attaches its behaviour to `Animal`, so this creature gets none of it.

If either case affects your mod, open an issue. These are worth a code change.

## Other AI mods

Another AI mod can block a Tamekind behaviour if both use the same priority and the same flags. The game cannot break the tie, so whichever goal starts first keeps control. Tamekind uses priorities 0 to 35 in vanilla's goal selector.

If a behaviour never happens, stand near the animal and run **`/tamekind goals`**. It lists every collision between goals at the same priority, including goals from vanilla and other mods. [Troubleshooting](Troubleshooting.md) covers what to check next.

## Mods that overlap

Tamekind works alongside most husbandry mods because it does not change loot tables, add items or replace vanilla entities.

If another mod also adds panic or shelter behaviour, both will run and their priorities decide which one wins. To use the other mod's version, turn off the matching part of Tamekind in the [config](Configuration.md).
