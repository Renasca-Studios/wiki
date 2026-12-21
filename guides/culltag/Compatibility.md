# Compatibility

**[Passable Foliage](https://modrinth.com/mod/passable-foliage) is incompatible.** It changes leaf collision, which can cause mismatched visibility. Fabric Loader blocks this combination.

- **Modded windows** can block names if their collision shape crosses the sightline. Add their IDs to [the transparent block tag](Configuration.md#transparent-blocks).
- **Named mobs and armor stands** must report a visible name. Entities invisible to the viewer are skipped. This includes many holograms.
- **Nicknames** still use the normal visibility rules if Minecraft draws the label. A client mod drawing its own labels may ignore them.
- **Packet mods** can change what players see. If another mod rewrites entity flags, test with it disabled on a separate server.
- **Scoreboard teams** keep their members and name visibility settings. Older CullTag releases used a team named `culltag_hidden`. [Check ownership](Troubleshooting.md#old-scoreboard-team) before removing it.
