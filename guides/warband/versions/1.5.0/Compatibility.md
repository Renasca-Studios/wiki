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
- **[Zombie Break & Build](https://modrinth.com/mod/zombies-break-and-build)**: auto-detected. That mod's whole purpose is mob block manipulation - breaking, building, bridging, height adjustment, accumulated block damage, build protection - and it covers the ground far more thoroughly than one Warband behaviour can. So when it is loaded, **Warband's siege mining stands down entirely** and hands the domain over.

  Two mods independently deciding to break the same wall is worse than either alone: duplicated holes, competing movement goals, doubled block-break audio, and Warband would happily mine through blocks the other mod's build protection is trying to keep. Clean ownership beats partial overlap.

  Everything else Warband does is untouched - squads, roles, tactics, difficulty, factions - and **creeper breaching stays Warband's**, since that is an explosion rather than mining and the other mod does not do it.

  Set `siegeMiningDeferToOtherMods=false` to run both anyway. Supported, not recommended.

- **Any mod's hostile mobs**: modded mobs that extend a vanilla class (most custom zombies) are picked up automatically. Ones that do not can be opted in by entity id with `customMobPools` - see [Configuration](Configuration.md).

## Adding another illager mod yourself

Since 1.4.1 the illager integration is driven by entity-type tags rather than a list built into the mod, so you do not have to wait for a Warband update to get a new illager mod recognised. Illager Invasion needs no setup; anything else can be added with a datapack.

| Tag | What it does |
|---|---|
| `#warband:illager_like` | Warband treats these as illagers: names and ranks them, gives them factions, grudges, territory and doctrines. Vanilla illagers are included automatically. |
| `#warband:illager_support` | Takes the SUPPORT role - stays back, buffs and heals - instead of being classified by its attack. |
| `#warband:illager_summoner` | Summons reinforcements, so it is crowned before its escort at a faction seat. |
| `#warband:faction_seat_boss` | Eligible to become a stronghold's single Warmarshal. |

A datapack entry looks like this, in `data/warband/tags/entity_type/illager_like.json`:

```json
{
  "replace": false,
  "values": [
    { "id": "somemod:heretic", "required": false }
  ]
}
```

Keep `"replace": false` so you add to Warband's list rather than replacing it, and `"required": false` so the pack still loads when that mod is absent.

Any illager whose entity id is not in the `minecraft` namespace is titled after its own type - a `somemod:heretic` becomes a "Heretic" - instead of taking a Warband rank like Pillager or Enforcer. Override that name, or translate it, with the key `warband.role.somemod.heretic` in a resource pack.
- **[Stormie's Spiders](https://modrinth.com/mod/stormies-spiders)**: auto-detected. When loaded, Warband's `CeilingCrawlGoal` is skipped so Stormie's realistic climbing owns that domain. Web throws, sticky paths, and leap-strikes still apply.
