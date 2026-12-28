# Compatibility

Warband runs on the server and detects other mods automatically wherever possible. Find your mod below to see what changes when both are installed.

## Known integrations

### Illagers and structures

- **[Illager Invasion](https://modrinth.com/mod/illager-invasion)** needs no setup. Its custom illagers join factions and use their doctrines, and its forts and labyrinths become faction camps. If Invokers are enabled, an Invoker is preferred as the Warmarshal of a faction seat.
- **[The Lost Castle](https://modrinth.com/mod/the-lost-castle)** adds `tlc:lost_castle`, which Warband treats as a faction seat.

### Bosses and gear

- **[True Ending](https://modrinth.com/mod/true-ending)** takes over the Ender Dragon. Warband turns off its own dragon abilities when it detects True Ending and keeps its Wither abilities.
- **[Ascendant Armory](https://modrinth.com/mod/ascendant-armory)** provides the support from its side. With both mods installed, mobs stamped by Warband can influence core drops.

### Climbing and block breaking

- **[Stormie's Spiders](https://modrinth.com/mod/stormies-spiders)** takes over spider climbing. Warband skips its own `CeilingCrawlGoal` when that mod is loaded. Web throws, sticky paths and leap strikes still apply.
- **[Zombie Break & Build](https://modrinth.com/mod/zombies-break-and-build)** takes over block breaking, and **Warband's siege mining turns off entirely**.

Zombie Break & Build handles breaking, building, bridging, height adjustment, accumulated block damage and build protection. Running both systems would cause duplicate holes, competing movement and doubled block-breaking sounds. Warband could also mine blocks that the other mod is protecting.

Squads, roles, tactics, difficulty and factions carry on as normal. **Creeper breaching also stays with Warband**, because it is an explosion and the other mod does not do it.

To run both block-breaking systems anyway, set `siegeMiningDeferToOtherMods=false`. This is supported but not recommended.

### Other hostile mobs

**Any mod's hostile mobs** are picked up automatically if they extend a vanilla class, as most custom zombies do. You can add the others by entity id with `customMobPools`. See [Configuration](Configuration.md).

## Structure mods

Structure tags decide which buildings become faction strongholds.

| Tag | Built-in entries |
|-----|------------------|
| `warband:faction_seats` | `minecraft:mansion`, `tlc:lost_castle` |
| `warband:faction_camps` | `minecraft:pillager_outpost`, `illagerinvasion:illager_fort`, `illagerinvasion:labyrinth` |

A faction seat can crown a Warmarshal, and it breaks when that Warmarshal dies. A faction camp gets a garrison but is not a seat of power.

## Adding another illager mod yourself

Since 1.4.1 you can add an illager mod with a datapack, without waiting for a Warband update. Illager Invasion already works without one.

Add the mod's entity ids to the tags that fit.

| Tag | What it does |
|---|---|
| `#warband:illager_like` | Warband treats these as illagers: names and ranks them, gives them factions, grudges, territory and doctrines. Vanilla illagers are included automatically. |
| `#warband:illager_support` | Takes the SUPPORT role - stays back, buffs and heals - instead of being classified by its attack. |
| `#warband:illager_summoner` | Summons reinforcements, so it is crowned before its escort at a faction seat. |
| `#warband:faction_seat_boss` | Eligible to become a stronghold's single Warmarshal. |

This example goes in `data/warband/tags/entity_type/illager_like.json`.

```json
{
  "replace": false,
  "values": [
    { "id": "somemod:heretic", "required": false }
  ]
}
```

- Keep `"replace": false` so your entries are added to Warband's list.
- Keep `"required": false` so the pack still loads when that mod is missing.

Illagers from outside the `minecraft` namespace are titled after their own type. A `somemod:heretic` becomes a "Heretic" and does not take a Warband rank such as Pillager or Enforcer. To change or translate that name, set `warband.role.somemod.heretic` in a resource pack.
