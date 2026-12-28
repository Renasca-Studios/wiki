# Troubleshooting

Pick the problem you are seeing and work through the checks in order. The `/culltag` commands require Game Master permissions.

## I can see names through walls

1. **Is CullTag running?** Run `/culltag stats` twice. If the sweep count does not move, check that CullTag is enabled on the dedicated server.
2. **Are you in range?** Stand within the default 64 blocks and leave spectator mode.
3. **Does the wall cover the name?** It must reach above the player's head to where the name floats.
4. **Is the wall solid?** Test with stone. Glass and ordinary ice are [transparent](Configuration.md#transparent-blocks), and fences can leave gaps.
5. **Is it a mob?** Check that `cull_entity_nametags=true` is set and that the entity reports a visible name.

## A name stays hidden or flickers

First find out whether CullTag is hiding the name.

1. Run `/culltag disable` to release its overrides.
2. If the name is still wrong, check whether the player is actually crouching, then check team visibility and [client mods](Compatibility.md).
3. Run `/culltag enable` to restore culling.

Two patterns point to a setting.

| What you see | What to check |
| --- | --- |
| The name changes at a fixed distance | Check `max_distance`. Vanilla visibility resumes beyond that boundary. |
| Glass blocks a name | Run `/reload` and check the transparent tag count in the log. |

## A crowded area slows down

Compare [average sweep times](Commands.md#reading-stats) with and without named mobs. Then adjust one of these [settings](Configuration.md).

- Raise `check_interval_ticks` to run fewer checks.
- Lower `max_distance` to check fewer targets.

## Old scoreboard team

Older CullTag releases used a team named `culltag_hidden`. CullTag 1.1.5 leaves it alone, so it can remain in your world.

1. Run `/team list culltag_hidden` to see its members.
2. Check other mods and team settings to make sure nothing else uses it.
3. Back up your world before removing a team.
