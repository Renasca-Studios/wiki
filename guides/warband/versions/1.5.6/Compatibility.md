# Compatibility

Every mod on this page is optional. Before adding one, check that it has a Fabric build for your Minecraft version.

## Structure mods

Warband uses structure tags to decide which places are faction strongholds. Add a structure to one of these tags to give it a garrison.

| Tag | Built-in entries |
|-----|------------------|
| `warband:faction_seats` | `minecraft:mansion`, `tlc:lost_castle` |
| `warband:faction_camps` | `minecraft:pillager_outpost`, `illagerinvasion:illager_fort`, `illagerinvasion:labyrinth` |

A **seat** can crown a Warmarshal, and it breaks when that Warmarshal dies. A **camp** gets a garrison and never becomes a seat of power.

## Known integrations

### Illagers and structures

- [Illager Invasion](https://modrinth.com/mod/illager-invasion) illagers join factions. Its forts and labyrinths count as camps. An eligible Invoker takes priority when a seat chooses a Warmarshal.
- [The Lost Castle](https://modrinth.com/mod/the-lost-castle) adds a faction seat at `tlc:lost_castle`.

### Mob behavior

- [Zombie Break & Build](https://modrinth.com/mod/zombies-break-and-build) takes over mining by default. Warband still controls creeper breaching. Set `siegeMiningDeferToOtherMods=false` only if you want both mining systems running.
- [Stormie's Spiders](https://modrinth.com/mod/stormies-spiders) handles ceiling movement. Warband keeps web throws, sticky paths and leaps.
- Other modded mobs often work without setup. Many that extend a vanilla class inherit their family's tactics. For the rest, use [customMobPools](Configuration.md#modded-mob-support).

### Bosses and loot

- [True Ending](https://modrinth.com/mod/true-ending) handles the dragon fight when detected. Warband keeps its Wither abilities.
- [Ascendant Armory](https://modrinth.com/mod/ascendant-armory) can use Warband mob data to adjust core drops.

## Adding another illager mod yourself

Add the mod's illagers to these entity type tags in a datapack. Illager Invasion already has entries, so it needs no datapack.

| Tag | What it does |
|---|---|
| `#warband:illager_like` | These mobs can join factions, receive names and ranks, follow doctrines and hold grudges. Vanilla illagers are included automatically. |
| `#warband:illager_support` | Takes the SUPPORT role - stays back, buffs and heals - instead of being classified by its attack. |
| `#warband:illager_summoner` | Summons reinforcements, so it is crowned before its escort at a faction seat. |
| `#warband:faction_seat_boss` | Eligible to become a stronghold's single Warmarshal. |

This example adds one mob to `illager_like`. Save it as `data/warband/tags/entity_type/illager_like.json`.

```json
{
  "replace": false,
  "values": [
    { "id": "somemod:heretic", "required": false }
  ]
}
```

- Keep `"replace": false` so you add to Warband's list and don't overwrite it.
- Keep `"required": false` so the pack still loads when that mod is absent.

### Changing the displayed title

An illager from outside the `minecraft` namespace is titled after its own type. A `somemod:heretic` becomes a "Heretic" and doesn't take a Warband rank such as Pillager or Enforcer. To rename or translate the title, set the key `warband.role.somemod.heretic` in a resource pack.
