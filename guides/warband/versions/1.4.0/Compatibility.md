# Compatibility

Warband is server-side and uses soft detection wherever possible.

## Structure mods

Faction strongholds are driven by structure tags:

| Tag | Built-in entries |
|-----|------------------|
| `warband:faction_seats` | `minecraft:mansion`, `tlc:lost_castle` |
| `warband:faction_camps` | `minecraft:pillager_outpost`, `illagerinvasion:illager_fort`, `illagerinvasion:labyrinth` |

Faction seats can crown a Warmarshal and break when that Warmarshal dies. Faction camps get garrison treatment without becoming a seat of power.

## Known integrations

- **[Illager Invasion](https://modrinth.com/mod/illager-invasion)**: custom illagers join factions and doctrines; forts/labyrinths are faction camps. If Invokers are enabled, an Invoker is preferred as the Warmarshal for a faction seat.
- **[The Lost Castle](https://modrinth.com/mod/the-lost-castle)**: `tlc:lost_castle` is treated as a faction seat.
- **[True Ending](https://modrinth.com/mod/true-ending)**: Warband disables its Ender Dragon abilities when True Ending is detected, leaving Wither abilities intact.
- **[Ascendant Armory](https://modrinth.com/mod/ascendant-armory)**: supported from Ascendant Armory's side; Warband-stamped mobs can influence core drops when both mods are installed.
- **Any mod's hostile mobs**: modded mobs that extend a vanilla class (most custom zombies) are picked up automatically. Ones that do not can be opted in by entity id with `customMobPools` - see [Configuration](Configuration.md).
- **[Stormie's Spiders](https://modrinth.com/mod/stormies-spiders)**: auto-detected. When loaded, Warband's `CeilingCrawlGoal` is skipped so Stormie's realistic climbing owns that domain. Web throws, sticky paths, and leap-strikes still apply.
