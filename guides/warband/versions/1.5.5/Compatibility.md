# Compatibility

Find out what changes when you add another mod, or use datapack tags to bring new illagers and structures into the faction war. Every mod listed here is optional. Before adding one, check that it has a Fabric build for your Minecraft version.

## Structure mods

Warband uses structure tags to decide which places count as faction strongholds.

| Tag | Built-in entries |
|-----|------------------|
| `warband:faction_seats` | `minecraft:mansion`, `tlc:lost_castle` |
| `warband:faction_camps` | `minecraft:pillager_outpost`, `illagerinvasion:illager_fort`, `illagerinvasion:labyrinth` |

A seat can crown a Warmarshal and breaks when that Warmarshal dies. A camp gets a garrison but never becomes a seat of power.

## Known integrations

| Mod | What changes in play |
| --- | --- |
| [Illager Invasion](https://modrinth.com/mod/illager-invasion) | Its illagers join factions. Forts and labyrinths count as camps. An eligible Invoker takes priority when a seat chooses a Warmarshal. |
| [The Lost Castle](https://modrinth.com/mod/the-lost-castle) | Adds a faction seat at `tlc:lost_castle`. |
| [True Ending](https://modrinth.com/mod/true-ending) | Handles the dragon fight when detected. Warband keeps its Wither abilities. |
| [Ascendant Armory](https://modrinth.com/mod/ascendant-armory) | Can use Warband mob data to adjust core drops. |
| [Zombie Break & Build](https://modrinth.com/mod/zombies-break-and-build) | Takes over mining by default. Warband still controls creeper breaching. |
| [Stormie's Spiders](https://modrinth.com/mod/stormies-spiders) | Handles ceiling movement. Warband keeps web throws, sticky paths and leaps. |

With Zombie Break & Build, set `siegeMiningDeferToOtherMods=false` only if you intend to run both mining systems.

Many modded mobs that extend vanilla classes inherit their family's tactics. Add other hostile mobs with [customMobPools](Configuration.md#modded-mob-support).

## Adding another illager mod yourself

Add the mod's illagers to these entity type tags in a datapack. Illager Invasion already has entries, so you don't need to add it.

| Tag | What it does |
|---|---|
| `#warband:illager_like` | These mobs can join factions, receive names and ranks, follow doctrines and hold grudges. Vanilla illagers are included automatically. |
| `#warband:illager_support` | Takes the SUPPORT role - stays back, buffs and heals - instead of being classified by its attack. |
| `#warband:illager_summoner` | Summons reinforcements, so it is crowned before its escort at a faction seat. |
| `#warband:faction_seat_boss` | Eligible to become a stronghold's single Warmarshal. |

This example lets `somemod:heretic` join factions. Save it in your datapack as `data/warband/tags/entity_type/illager_like.json`.

```json
{
  "replace": false,
  "values": [
    { "id": "somemod:heretic", "required": false }
  ]
}
```

- Keep `"replace": false` to add to Warband's list without overwriting it.
- Keep `"required": false` so the pack still loads when the other mod is absent.

### Names for modded illagers

An illager whose entity ID is outside the `minecraft` namespace takes its title from its own type. A `somemod:heretic` becomes a "Heretic" and doesn't use a Warband rank such as Pillager or Enforcer.

To rename or translate that title, set the key `warband.role.somemod.heretic` in a resource pack.
