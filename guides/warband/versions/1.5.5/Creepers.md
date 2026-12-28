# Creepers

Keep a cat or ocelot nearby. A creeper's fear of them overrides Warband's movement tactics.

From [difficulty](Difficulty.md) 0.55, a creeper can approach from the side, break contact when you spot it or press you while you're on a ledge.

## Wall breaches

Hiding behind a wall can bring the blast to your base. From 0.60, a creeper that can't reach you can move up to the wall and light its fuse. This requires `minecraft:mob_griefing`.

The explosion follows vanilla rules. It can damage blocks that a miner can't dig through.

**You'll need to rebuild blast damage yourself.** The [repair timer](Siege-and-Repairs.md) only covers holes dug by Warband miners.

Server owners can stop deliberate breaches with `creeperBreachEnabled=false`. Creepers can still explode normally.

## Charged creepers

Give a charged creeper extra room because its explosion is larger.

Above 0.55, some creepers can spawn already charged. The chance rises to about 30% at difficulty 1.0. Since 1.5.2 they appear at full health with no lightning flash or fire to warn you.

Lightning can still charge an ordinary creeper.
