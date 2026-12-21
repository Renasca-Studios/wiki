# Datapack Tags

Use datapack tags to change which animals and blocks Tamekind recognises.

Use `"replace": false` to keep existing entries. Mark optional mod IDs with `"required": false`. This example adds a herd animal when placed in `data/tamekind/tags/entity_type/herdable.json`.

```json
{
  "replace": false,
  "values": [
    { "id": "somemod:capybara", "required": false }
  ]
}
```

## Entity tags

`data/tamekind/tags/entity_type/`

| Tag | Effect |
|---|---|
| `managed` | enables Tamekind for a species derived from Minecraft's Animal class. Includes `#tamekind:herdable` and `#tamekind:mounts` by default |
| `grazers` | allows managed animals to turn grass into dirt when mob griefing is enabled |
| `herdable` | enables following, alpha election, watch duty, shared positions and panic spread |
| `predators` | counts as a general threat, including the Frostbite in the 26.4 preview. Tamed animals and members of the same species are excluded |
| `predators_of/<namespace>/<path>` | the named prey flees these predators. Wolves and foxes also use the tag to hunt |
| `disabled` | disables Tamekind behaviours for this type while preserving existing saved memories and base size |
| `freezers` | freezes far longer when alerted, and skips the drift-away stage. Rabbits and chickens by default |
| `mating_displays` | performs a courtship display before breeding |
| `heat_sensitive` | seeks shade at midday and all summer |
| `mounts` | feeding counts as feeding a mount, which extends how long the trust lasts |

For a solitary species, use `managed.json` instead. Add the same entry to `grazers.json` only for a grass eater. A predator listed as a threat does not have to be managed. After adding species, restart or reload the affected chunks so the animals receive their goals. Previously saved base sizes and memories are preserved.

The shipped `predators_of/minecraft/fox` includes wolves. Set `predatorTurfConflictEnabled=false` to suppress this Tamekind rivalry at runtime. Vanilla targeting remains independent.

Adding a predator makes prey flee. Only wolves and foxes get Tamekind hunting goals. See [Mod Compatibility](Mod-Compatibility.md).

## Block tags

`data/tamekind/tags/block/`

| Tag | Effect |
|---|---|
| `grazing_blocks` | animals graze and rest here |
| `shelter_blocks` | counts as cover overhead, even under open sky |
| `comfort_blocks` | preferred ground for resting, including wool, wool stairs and wool slabs |
| `nest_blocks` | with `requireChickenNest=true`, a laying chicken needs one below or beside it. Hay and leaves, including poplar, count |
| `water_blocks` | animals drink at the edge of these |
| `avoid_blocks` | hazard detection and escape destination checks, including lava, fire, cactus, powder snow and the optional 26.4 brittle ice and icicle entries |
| `soft_avoid_blocks` | avoided when there is a better option. Crops, farmland, snow |

Stampede damage only applies to blocks in both `tamekind:soft_avoid_blocks` and `minecraft:crops`. It requires `stampedeCropDamageEnabled=true` and the mob griefing rule.

Add soft ground to `comfort_blocks` and custom drinking water to `water_blocks`.

## Biome tags

`data/tamekind/tags/worldgen/biome/comfortable_in/<namespace>/<path>`

An animal grazes longer in a listed biome. Each species has its own list. The Dappled Forest is included for sheep, chickens, cows, pigs, rabbits and foxes. To extend this for cows, add biome IDs to `data/tamekind/tags/worldgen/biome/comfortable_in/minecraft/cow.json`.

## Missing entries

If a behavior stops after a pack change, check the namespace and file path. Missing tag files can leave the eligible list empty.
