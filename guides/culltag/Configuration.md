# Configuration

Edit `config/culltag.properties` on the server after first start. Run `/culltag reload` to apply changes.

| Key | Default | Effect |
| --- | --- | --- |
| `enabled` | `true` | Set to `false` to release nametag overrides. |
| `max_distance` | `64` | Check targets within 1 to 64 blocks. Outside this distance vanilla rules apply. |
| `check_interval_ticks` | `10` | Wait 1 to 40 ticks between checks. At 20 TPS, 10 ticks take half a second. |
| `cull_entity_nametags` | `true` | Include visible names on mobs and armor stands. Set to `false` for players only. |
| `hide_player_waypoints` | `false` | Hide all player dots on the locator bar. Mob markers stay available. |

A shorter interval makes changes appear sooner. Check [sweep time](Commands.md) before and after adjusting it. If the file becomes unreadable, the old settings stay active. Fix the file and reload before relying on toggles to persist.

> **Private preview for Minecraft 26.3 (Goobers settings)**
>
> Goobers uses `check_interval_ticks=3` and `max_distance=64`. At 20 TPS, names update every 0.15 seconds within 64 blocks.

## Keep raid markers while hiding players

In CullTag 1.1.4 or newer, add `hide_player_waypoints=true` to `config/culltag.properties`. Run `/culltag reload` and check that the reply shows the setting is true. Then run `/gamerule minecraft:locator_bar true`. Update servers running 1.1.3 to use this setting.

Players can receive markers from mobs such as pillagers marked by Raid Bar. They never appear as locator dots, even in the open or on the same team. This applies in every dimension. Other tracking tools such as an item compass can still reveal a player.

The default is `false`. Changing the setting and reloading updates connected players immediately. The nametag commands `/culltag enable` and `/culltag disable` leave the locator setting alone. Before removing CullTag, switch the game rule off if you want player markers to stay hidden.

## Transparent blocks

Glass, panes, bars, chains, ladders, scaffolding, ice and frosted ice let names show through by default. Packed ice and blue ice can block them. The separate 26.4 build also treats brittle ice as transparent.

To make oak leaves transparent to CullTag, put this file in a server datapack at `data/culltag/tags/block/transparent.json`.

```json
{
  "replace": false,
  "values": ["minecraft:oak_leaves"]
}
```

Run Minecraft's `/reload` to apply the datapack. Check the server log for the number of transparent blocks. A count of zero means even glass can block names.
