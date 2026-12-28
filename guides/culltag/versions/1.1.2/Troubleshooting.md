# Troubleshooting

Run `/culltag stats` first. It answers most of these problems in one line. The command needs permission level 2.

## Nothing is being hidden at all

Two players in the same room with a clear view of each other are supposed to see each other's nametags. Test with a solid wall between you, then compare your stats with this table.

| What you find | Cause | What to do |
|---|---|---|
| `enabled=false` in the config | Culling was turned off in the file or with `/culltag disable` | Run `/culltag enable` |
| Sweeps climb but rays stay at zero | Everything is out of range, in another dimension, a spectator or invisible | Compare `max_distance` with how far apart things actually are |
| Sweeps do not climb | The tick hook is not running, which usually means the mod failed to load | Check the server log for a mixin error at startup |

A failure in `culltag.mixins.json` is fatal, so in that case the server would not have started.

## A nametag shows through glass, a pane or a fence

This is intended. Blocks in the `#culltag:transparent` tag let nametags show because you can see through them.

Use a datapack to add blocks to the tag or remove them from it. See [Configuration](Configuration.md).

## A named mob's nametag still shows through walls

- Check the config for `cull_entity_nametags=false`. Set it to `true` and run `/culltag reload`.
- Check whether the mob is invisible. Invisible entities are never culled, which keeps hologram armour stands readable.

## A nametag is stuck hidden

1. Run `/culltag disable`. This restores every nametag, including any that a client is still hiding after the server has lost track of it.
2. Run `/culltag enable`.
3. If the nametag gets stuck again, report it as a bug and include the two positions involved.

Do the same after a hot jar swap. Clients can still be hiding nametags on instructions from the previous jar, and the new jar knows nothing about them.

## A nametag disappears when the target is only *nearly* behind cover

The check looks at the floating nametag above the head. If a block covers the tag, it is hidden even when you can see part of the body. This is deliberate and matches what the client would draw.

## Nametags flicker

- **Near trees or other blocks.** Look for [PassableFoliage](https://modrinth.com/mod/passable-foliage) or another mod that changes block collision shapes on the client only. This is the usual cause and the reason PassableFoliage is blocked outright.
- **At one particular distance.** Things right on the edge of `max_distance` flicker as they cross it. There is nothing to fix.

## Performance

Check the average sweep time in `/culltag stats`, which covers the last 100 sweeps. If it is genuinely a problem, try these changes in order.

1. Raise `check_interval_ticks`. This divides the whole cost.
2. Turn off `cull_entity_nametags` if you have a lot of named visible mobs. This is the other big saving.
3. Lower `max_distance`. This only removes the things at the edge of the range.

Player cost grows with the square of how many players are close together. A hundred players spread across a world is cheap. A hundred players in a lobby is not.

## A `culltag_hidden` team is in my `/team list`

It is left over from 1.1.x, which used it for a feature that no longer exists. It is deleted automatically the first time the server starts on a version newer than 1.1.1.
