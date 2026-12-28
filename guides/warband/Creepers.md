# Creepers

Hiding behind a wall may not save you from a creeper, and the damage it does won't repair itself. Keep a cat or ocelot nearby. Creepers still fear them, and that fear overrides Warband's movement tactics.

From [difficulty](Difficulty.md) 0.55, a creeper can

- approach from the side
- break contact when you spot it
- press you when you're on a ledge

## Wall breaches

From 0.60, a creeper that can't reach you can walk up to your wall and light its fuse. This only happens when `minecraft:mob_griefing` is on. The explosion follows vanilla rules and can damage blocks a miner can't dig through.

**You'll have to rebuild after the blast.** The [repair timer](Siege-and-Repairs.md) only covers Warband mining.

To stop deliberate breaches, set `creeperBreachEnabled=false`. Creepers can still explode normally.

## Charged creepers

Give a charged creeper extra room because its explosion is larger. Above difficulty 0.55, creepers can spawn already charged. At maximum difficulty, **10% of eligible creepers** do.

These creepers start at full health, and there's no lightning flash or fire to warn you. Lightning can still charge an ordinary creeper.
