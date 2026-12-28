# Compatibility

**[Passable Foliage](https://modrinth.com/mod/passable-foliage) is incompatible.** Fabric Loader blocks the combination, so remove one of the two mods. Passable Foliage changes leaf collision, which can cause mismatched visibility.

Find the type of mod or feature you use below.

## Modded windows

A modded window can block names if its collision shape crosses the sightline. Add its block ID to [the transparent block tag](Configuration.md#transparent-blocks) to let names through.

## Named mobs, armor stands and holograms

CullTag only checks a mob or armor stand that reports a visible name. It skips entities that are invisible to the viewer, which includes many holograms.

## Nicknames and client labels

Nicknames follow the normal visibility rules when Minecraft draws the label. A client mod that draws its own labels may ignore those rules.

## Packet mods

Mods that change packets can also change what players see. If another mod rewrites entity flags, test with that mod disabled on a separate server.

## Scoreboard teams

Teams keep their members and name visibility settings.

Older CullTag releases used a team named `culltag_hidden`. If your world still has it, [check ownership](Troubleshooting.md#old-scoreboard-team) before you remove it.
