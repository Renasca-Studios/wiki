# Datapack Tags

Use datapack tags to choose which animals herd, what they fear and where they graze, drink or shelter. You do not need to write code or wait for a Tamekind update. Tags are the supported way to change these rules, since the mod's API is read-only.

To add an entry

1. Find the tag you need in the tables below.
2. Create its JSON file at the path shown for that group in your datapack.
3. Set `"replace": false` so your entries are added to the existing list.
4. Set `"required": false` on any entry from a mod that might not be installed.

This example adds a modded capybara.

```json
{
  "replace": false,
  "values": [
    { "id": "somemod:capybara", "required": false }
  ]
}
```

## Entity tags

Put these in `data/tamekind/tags/entity_type/`.

| Tag | Effect |
|---|---|
| `herdable` | joins the whole herd layer: following, alpha election, the watch, shared positions, panic spread |
| `predators` | counts as a threat to any animal that sees it |
| `predators_of/<namespace>/<path>` | **drives both directions at once**: the prey flees this predator, and the predator hunts the prey |
| `disabled` | Tamekind ignores this type entirely |
| `freezers` | freezes far longer when alerted, and skips the drift-away stage. Rabbits and chickens by default |
| `mating_displays` | performs a courtship display before breeding |
| `heat_sensitive` | seeks shade at midday and all summer |
| `mounts` | feeding counts as feeding a mount, which extends how long the trust lasts |

### Setting up predators and prey

Name the `predators_of` file after the prey and list its predators inside. For example, wolves and foxes are rivals in Tamekind because wolf is listed in `predators_of/minecraft/fox`. Foxes flee wolves, and wolves hunt foxes.

**Only wolves and foxes can hunt through this tag.** Prey will flee from a modded predator you list, but that predator will not hunt them. See [Mod Compatibility](Mod-Compatibility.md).

## Block tags

Put these in `data/tamekind/tags/block/`.

| Tag | Effect |
|---|---|
| `grazing_blocks` | animals graze and rest here |
| `shelter_blocks` | counts as cover overhead, even under open sky |
| `comfort_blocks` | strongly preferred for resting and night huddles |
| `nest_blocks` | chickens will only lay near one of these |
| `water_blocks` | animals drink at the edge of these |
| `avoid_blocks` | never walked on or stood in. Lava, fire, cactus, powder snow |
| `soft_avoid_blocks` | avoided when there is a better option. Crops, farmland, snow |

Most packs only need to add modded hay to `comfort_blocks` and modded pond water to `water_blocks`.

Use `soft_avoid_blocks` for ground that animals should avoid but may cross in an emergency. A panicking herd tries to stay off your wheat, but it can still cross the field to escape a wolf.

## Biome tags

These tags set where each species feels comfortable. Animals in a comfortable biome graze longer and settle more readily.

`data/tamekind/tags/worldgen/biome/comfortable_in/<namespace>/<path>`

Each species has its own tag, so a modded desert creature can be comfortable in a biome that does not suit a cow.

## A tag with no file is silently empty

If a habitat behaviour stops after a datapack change, first check that the tag's JSON file exists and is in the right place.

A `TagKey` with a missing file becomes an empty tag. The game shows no error and writes nothing to the log. The behaviour simply stops applying to anything.
