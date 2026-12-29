# Configuration

To change a setting, start the server once so the file exists, edit `config/culltag.properties` on the server, then run `/culltag reload`.

| Key | Default | Effect |
| --- | --- | --- |
| `enabled` | `true` | Set to `false` to release nametag overrides. |
| `max_distance` | `64` | Check targets within 1 to 64 blocks. Outside this distance vanilla rules apply. |
| `check_interval_ticks` | `10` | Wait 1 to 40 ticks between checks. At 20 TPS, 10 ticks take half a second. |
| `cull_entity_nametags` | `true` | Include visible names on mobs and armor stands. Set to `false` for players only. |
| `hide_player_waypoints` | `false` | Hide all player dots on the locator bar. Mob markers stay available. |

**Want names to react faster?** Lower `check_interval_ticks`. Compare the [sweep time](Commands.md) before and after the change.

**Did a reload fail?** CullTag keeps the old settings if it cannot read the file. Fix the file and reload before you rely on `/culltag enable` or `/culltag disable` to persist.

> **Private preview for Minecraft 26.3 (example settings)**
>
> This sample CullTag configuration uses `check_interval_ticks=3` and `max_distance=64`. At 20 TPS, player names update every 0.15 seconds within 64 blocks.

## Keep raid markers while hiding players

You can leave the locator bar on for mob markers, such as pillagers marked by Raid Bar, and remove every player dot. This needs CullTag 1.1.4 or newer, so update any server still running 1.1.3.

1. Add `hide_player_waypoints=true` to `config/culltag.properties`.
2. Run `/culltag reload` and check that the reply shows the setting is true.
3. Run `/gamerule minecraft:locator_bar true`.

Players then never appear as locator dots, even in the open or on the same team. This applies in every dimension. Other tracking tools such as an item compass can still reveal a player.

The setting is `false` by default. Connected players see a change as soon as you reload. `/culltag enable` and `/culltag disable` only affect nametags and leave the locator setting alone.

Before you remove CullTag, turn the game rule off if you want player markers to stay hidden.

## Transparent blocks

| Block | Do names show through by default? |
| --- | --- |
| Glass, panes, bars, chains, ladders, scaffolding | Yes |
| Ice and frosted ice | Yes |
| Brittle ice | Yes, in the separate 26.4 build |
| Packed ice and blue ice | No, they can block names |

You can add more blocks with a server datapack. This example makes oak leaves transparent to CullTag.

1. Create `data/culltag/tags/block/transparent.json` in the datapack with this content.

```json
{
  "replace": false,
  "values": ["minecraft:oak_leaves"]
}
```

2. Run Minecraft's `/reload` to apply the datapack.
3. Check the server log for the number of transparent blocks. If the count is zero, even glass can block names.
