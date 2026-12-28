# Multiplayer

In a group, squads favor the players who hurt them, more mobs can use tactics and a death briefly eases the fight nearby. Warband handles all of this on the server.

Set `multiplayerFeaturesEnabled` to turn threat memory, area smart budgets, shared intel and death mercy on or off.

## Threat memory

Damage a squad member and the squad remembers you as a threat. Among the players it can see, it is more likely to target the one with the higher threat. Threat fades over time.

A dogpile penalty lowers your score when several squadmates are already targeting you. This spreads attention around the group and helps prevent every mob from chasing one player to death.

## Area smart budget

The budget limits how many mobs in a fight get tactical AI. With `multiplayerFeaturesEnabled=true`, it is based on the local combat area.

- `maxSmartMobsPerPlayer` sets the base budget.
- `multiplayerSmartMobsPerExtraPlayer` adds to it for each additional nearby active player.

Mobs over the budget still spawn. They use vanilla behavior, with stat changes only, and receive no tactical goals.

## Shared squad intel

Two squads in the same fight can share where you were last seen. This only works between nearby squads in a limited radius, so mobs across the world do not learn your position.

## Death mercy

When a player dies, Warband can create a short mercy area around the death site. It lowers encounter enhancement pressure there. Nearby mobs can still hurt you, and the region keeps its difficulty memory.

| Setting | What it controls |
|---|---|
| `multiplayerDeathMercySeconds` | How long the mercy lasts |
| `multiplayerDeathMercyRadius` | How far it reaches |
| `multiplayerDeathMercyStrength` | How strongly it lowers the pressure |

## Group faction consequences

Fighting illagers together can earn heat and grudges for everyone nearby who took part. Revenge patrols can also scale with the number of nearby active players. See [The Illager War](Illager-War.md).

## Profiles

The config profiles also change how multiplayer feels.

| Profile | Extra-player budget | Death mercy | Protection from dogpiling |
|---|---|---|---|
| `SOFT` | Smaller | Stronger | Heavier |
| `BALANCED` | Middle ground | Middle ground | Middle ground |
| `BRUTAL` | Larger, with higher pressure | Shorter | Less |
