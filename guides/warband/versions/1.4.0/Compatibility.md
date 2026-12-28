# Compatibility

Warband runs on the server. It detects other mods where possible, so most of the integrations below need no setup.

## Known integrations

| Installed mod | What happens with Warband |
|---------------|---------------------------|
| [Illager Invasion](https://modrinth.com/mod/illager-invasion) | Its custom illagers join factions and use their doctrines. Its forts and labyrinths become faction camps. If Invokers are enabled, a faction seat prefers an Invoker as its Warmarshal. |
| [The Lost Castle](https://modrinth.com/mod/the-lost-castle) | The castle, `tlc:lost_castle`, counts as a faction seat. |
| [True Ending](https://modrinth.com/mod/true-ending) | Warband turns off its own Ender Dragon abilities. Its Wither abilities still work. |
| [Ascendant Armory](https://modrinth.com/mod/ascendant-armory) | Warband-stamped mobs can influence core drops. Ascendant Armory provides this support, and both mods must be installed. |
| [Stormie's Spiders](https://modrinth.com/mod/stormies-spiders) | Stormie's realistic climbing takes over and Warband skips its `CeilingCrawlGoal`. Warband's web throws, sticky paths and leap-strikes still apply. |

### Hostile mobs from any other mod

Mobs that extend a vanilla class are picked up automatically. Most custom zombies do this.

If a modded mob isn't picked up, add its entity id to `customMobPools`. The format and pool names are in [Configuration](Configuration.md).

## Structure mods

Warband uses structure tags to decide which buildings illager factions hold.

- A **faction seat** can crown a Warmarshal. The seat breaks when that Warmarshal dies.
- A **faction camp** gets a garrison but never becomes a seat of power.

| Tag | Built-in entries |
|-----|------------------|
| `warband:faction_seats` | `minecraft:mansion`, `tlc:lost_castle` |
| `warband:faction_camps` | `minecraft:pillager_outpost`, `illagerinvasion:illager_fort`, `illagerinvasion:labyrinth` |
