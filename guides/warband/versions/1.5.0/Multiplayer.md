# Multiplayer

Warband is server-side and supports co-op combat without simply multiplying every number.

## Threat memory

When a player damages a squad member, the squad records threat for that player. Threat decays over time. A visible player with higher threat is more likely to be selected, but the dogpile penalty lowers the score for players already being targeted by several squadmates.

This gives damage dealers consequences while avoiding the common multiplayer failure mode where every mob locks one player until they die.

## Area smart budget

With `multiplayerFeaturesEnabled=true`, tactical-AI budget is based on the local combat area:

- Base budget: `maxSmartMobsPerPlayer`
- Extra budget: `multiplayerSmartMobsPerExtraPlayer` per additional nearby active player

Mobs above the budget still spawn, but they fall through to vanilla/stat-only behavior instead of receiving tactical goals.

## Shared squad intel

Nearby squads can share last-known-position information in a limited radius. This lets two squads in the same fight react to the same pressure without giving every mob global knowledge.

## Death mercy

When a player dies, Warband can create a short local mercy area:

- `multiplayerDeathMercySeconds`
- `multiplayerDeathMercyRadius`
- `multiplayerDeathMercyStrength`

This reduces encounter enhancement pressure around the death site. It does not erase regional difficulty memory and does not make nearby mobs harmless.

## Group faction consequences

Nearby participants in illager fights can share faction heat and grudge consequences. Revenge patrols can scale with nearby active players, so faction retaliation better matches the group that caused it.

## Profiles

The standard config profiles tune multiplayer too:

- `SOFT`: smaller extra-player budget, stronger local death mercy, heavier anti-dogpile protection.
- `BALANCED`: middle-ground co-op tuning.
- `BRUTAL`: larger extra-player budget and higher pressure, but shorter mercy and less anti-dogpile protection.
