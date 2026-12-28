# Blazes and Witches

Blazes hold high ground and shoot from places you struggle to reach. Witches throw buff potions at the mobs beside them, so kill the witch first. Both start using these tactics at difficulty 0.45.

Both are smart-family ranged mobs and default to the Marksman role. The Illager Invasion integration marks witches as Support when it applies.

## Blazes

### Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Blaze Hover** | diff >=0.45 | Holds elevation and fires from positions players struggle to reach. Signals tactical effect when initiating. |
| **Pressure Unreachable** | diff >=0.45 | Will reposition to maintain fire on perched players. |

### Notes
Expect trouble if you defend from a tower. At difficulty 0.6, a Blaze picks a perch above your line of fire and stays there.

Blazes are only protected from friendly fire by other Blazes. They share no family with other Nether mobs.

## Witches

### Tactics

| Tactic | Threshold | Effect |
|--------|-----------|--------|
| **Witch Support** | diff >=0.45 | Throws a real splash potion at a squadmate. **Strength** at a frontline ally when a player threat is visible (pre-buff, before contact); **Regeneration** at a wounded ally (<55% HP). The visible arc means the support read is unambiguous, and the splash can catch adjacent allies. |
| **Pressure Unreachable** | diff >=0.45 | Will reposition to maintain potion line on perched players. |

### Notes
- Witches don't naturally form squads of their own. They join illager faction squads as Support, where they become the priority kill.
- They still throw potions at you as in vanilla. Buffing squadmates is an addition.
- Watch for a witch in an Iron Choir ambush squad. Strength on its bruisers before they reach you is one of the more dangerous combinations in the mod.

## Vex bond

Kill the Evoker to end a vex fight. Any vex it summoned dies with it, so you are not left fighting the leftovers.
