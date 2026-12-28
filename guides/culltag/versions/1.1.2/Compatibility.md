# Compatibility

CullTag works alongside most mods because it runs only on the server and changes only outgoing packets about nametags. PassableFoliage is the one mod it cannot run with.

| Mod or feature | Works with CullTag? |
|---|---|
| [PassableFoliage](https://modrinth.com/mod/passable-foliage) | No. The server will not start with both installed. |
| Modded glass and windows | Yes, after you add the blocks to a tag |
| Mods that add named mobs | Yes, automatically |
| Holograms | Yes, if their armour stands are invisible |
| Nickname and display-name mods | Yes |
| Mods that write entity metadata | Yes |
| Client mods that draw their own nametags | They run, but CullTag cannot hide those labels |
| Scoreboard teams | Yes. CullTag does not touch them. |

## PassableFoliage

PassableFoliage changes leaf collision shapes on both the server and the client, and the two do not agree. The server thinks leaves block the view while the client sees straight through them, so nametags flicker near any tree. Fabric Loader refuses to start with both mods installed so that this cannot happen quietly.

## Modded glass and windows

A glass or window block from another mod hides nametags until you add it to the `#culltag:transparent` tag. Any datapack can do this without waiting for a CullTag release. [Configuration](Configuration.md) has an example.

## Modded mobs

`cull_entity_nametags` covers every entity that reports a visible custom name, including those from other mods. There is nothing to set up.

## Holograms

Invisible entities are never culled. Hologram plugins and mods nearly always use invisible armour stands, so their text stays readable. A hologram built with visible armour stands does not get this protection.

## Nicknames and entity data

CullTag never reads a display name, so nickname mods are fine.

It rewrites the shared-flags byte in the outgoing packet and leaves the entity itself unchanged. Any other mod reading or writing that byte on the server sees the real value.

## Client mods that draw nametags

CullTag hides a tag by giving the client the information that makes vanilla's own rules hide it. A client mod that draws its own labels does not follow those rules, so its labels stay visible.

## Scoreboard teams

Team colours are safe in this version. Version 1.1.x used a per-viewer team override for its crouch-hiding feature, which cost that viewer the target's real team colour. Both the feature and the override are gone.

The leftover `culltag_hidden` team is deleted from the world scoreboard the first time an upgraded server starts.
