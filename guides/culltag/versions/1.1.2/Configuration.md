# Configuration

CullTag's settings live in `config/culltag.properties` on the server. Edit the file, then run `/culltag reload` or restart the server to apply your changes.

| Key | Default | Range | What it does |
|---|---|---|---|
| `enabled` | `true` | | Master switch. Turning it off restores every nametag immediately rather than just stopping the sweep. |
| `max_distance` | `32` | 1 to 64 | How far apart two things can be and still be checked. Beyond this they are left exactly as vanilla draws them. |
| `check_interval_ticks` | `10` | 1 to 40 | Server ticks between sweeps. 10 is about twice a second; 4 is about five times a second. |
| `cull_entity_nametags` | `true` | | Also cull named mobs and armour stands, not just players. |

The file is written on first start and rewritten every time it is read. A key you delete comes back with its default, and a value CullTag cannot read is replaced with the default.

`/culltag enable` and `/culltag disable` also save `enabled` to this file, so a change made in game survives a restart.

## Which setting should I change?

| Goal | Change |
|---|---|
| Nametags should react faster in PvP | Lower `check_interval_ticks` |
| Sweeps should cost less | Raise `check_interval_ticks` first, then consider lowering `max_distance` |
| Nametags should be hidden from further away | Raise `max_distance`, up to 64 |
| Only player nametags should be hidden | Set `cull_entity_nametags` to `false` |

### Range

`max_distance` is the main performance setting because it decides how many things need a line of sight check. The limit is 64 because vanilla stops drawing nametags at 64 blocks. Checking further could never change what anyone sees.

### Reaction time

`check_interval_ticks` changes how quickly nametags update. It has no effect on how accurate each check is. At 10, a player stepping out of cover can keep a hidden nametag for up to half a second. Lower it if that delay matters in PvP. The cost scales linearly, so checking twice as often costs twice as much.

### Named mobs and armour stands

Vanilla draws the names of named mobs and named armour stands through walls exactly as it draws a player's. `cull_entity_nametags` hides those too.

Invisible entities are always skipped, whatever this is set to, so armour stands used as holograms stay readable through terrain. Turn the setting off if you have a large number of named visible mobs in one place and want cheaper sweeps.

## Choose which blocks hide nametags

The see-through block list is a block tag called `#culltag:transparent`. It is **not** in the config file. You can see nametags through anything in the tag. Any other block with a collision shape hides them.

The tag ships with these blocks.

- Glass and stained glass
- Every glass pane
- Iron bars
- Chains
- Ladders
- Scaffolding

To change the list, override the tag with a datapack as you would any vanilla tag. This example lets nametags show through oak leaves. The file belongs at `data/culltag/tags/block/transparent.json`.

```json
// data/yourpack/tags/block/... is not it; override CullTag's own tag instead:
// data/culltag/tags/block/transparent.json
{ "replace": false, "values": ["minecraft:oak_leaves"] }
```
