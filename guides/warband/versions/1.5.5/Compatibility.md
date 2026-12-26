# Compatibility

These mods are optional. Check that each has a Fabric build for your Minecraft version before adding it.

## Structure mods

Structure tags determine which places count as faction strongholds.

| Tag | Built-in entries |
|-----|------------------|
| `warband:faction_seats` | `minecraft:mansion`, `tlc:lost_castle` |
| `warband:faction_camps` | `minecraft:pillager_outpost`, `illagerinvasion:illager_fort`, `illagerinvasion:labyrinth` |

Faction seats can crown a Warmarshal and break when that Warmarshal dies. Faction camps get garrison treatment without becoming a seat of power.

## Known integrations

- [Illager Invasion](https://modrinth.com/mod/illager-invasion) adds illagers to factions. Forts and labyrinths count as camps. An eligible Invoker takes priority when a seat chooses a Warmarshal.
- [The Lost Castle](https://modrinth.com/mod/the-lost-castle) adds a faction seat at `tlc:lost_castle`.
- [True Ending](https://modrinth.com/mod/true-ending) handles the dragon fight when detected. Warband keeps its Wither abilities.
- [Ascendant Armory](https://modrinth.com/mod/ascendant-armory) can use Warband mob data to adjust core drops.
- [Zombie Break & Build](https://modrinth.com/mod/zombies-break-and-build) takes over mining by default. Warband still controls creeper breaching. Set `siegeMiningDeferToOtherMods=false` only if you intend to run both mining systems.
- [Stormie's Spiders](https://modrinth.com/mod/stormies-spiders) handles ceiling movement. Warband keeps web throws, sticky paths and leaps.
- Many mobs that extend vanilla classes inherit their family's tactics. Use [customMobPools](Configuration.md#modded-mob-support) for other hostile mobs.

## Adding another illager mod yourself

Use entity type tags in a datapack to add other illager mods. Illager Invasion already has entries.

| Tag | What it does |
|---|---|
| `#warband:illager_like` | These mobs can join factions, receive names and ranks, follow doctrines and hold grudges. Vanilla illagers are included automatically. |
| `#warband:illager_support` | Takes the SUPPORT role - stays back, buffs and heals - instead of being classified by its attack. |
| `#warband:illager_summoner` | Summons reinforcements, so it is crowned before its escort at a faction seat. |
| `#warband:faction_seat_boss` | Eligible to become a stronghold's single Warmarshal. |

For example, save this as `data/warband/tags/entity_type/illager_like.json`.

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
