# Player Combat Evolved

**Private preview 0.1.0-alpha.29 for Fabric 26.3.** The server checks for the same version on every client before you join. There’s no public download yet.

## Attacks

| Action | What happens |
| --- | --- |
| Left-click with a sword | Swing immediately. Early hits deal reduced damage to one target. Wait for a full swing to sweep nearby targets, including animals. |
| Hold right-click with a sword | Release when the meter fills to lunge up to two blocks and thrust at one target. It costs 15 stamina. |
| Hold right-click with an axe | Release at full charge to throw it for 25 stamina. Pick it up where it lands, or enchant it with Loyalty to bring it back. |
| Crouch with a shield equipped | Raise the shield automatically. Each block costs 8 stamina. Below 8, the hit gets through and your shield drops for 0.8 seconds. |
| Hold a fully drawn bow | After two seconds, holding the draw drains 10 stamina per second. At zero stamina you lower the bow. |

The circle replaces the crosshair while you aim. Keep the dot on your target. Drawing the bow tightens the circle. Crouching halves the spread. Jumping widens it, and after two seconds at full draw the spread grows as stamina drains. At zero, you keep the arrow.

A crossbow shows a small circle while loading and when loaded. Bolts have no random spread. Multishot keeps its usual fan and arrows still drop over distance.

Watch where you swing. A sweep can hit your own pets, and thrown axes and tridents can strike them too. Attacks and snowball knockback against other players follow the server’s PvP and friendly fire rules.

## Why didn’t I move?

On level ground, a full thrust moves you up to **2 blocks** over three ticks in the direction you’re looking. It stops before the target or a wall. Jumping, swimming and releasing early all prevent the lunge. You can still take damage while lunging.

Sword thrusts and axe throws take **0.6 seconds** to charge once your swing recovers. Release right-click when the meter fills. The server checks how long you held the button when you release it. A short tap won’t launch an attack.

Hit or miss, the sword takes **0.6 seconds** to return after a thrust. Then the normal attack meter starts filling. Left-clicking early deals reduced damage without a sweep.

## Dodging

Look for **Dodge** under **Controls → Key Binds → Player Combat Evolved**. Hold a direction and dodge to roll. With no direction held, you take a shorter step back. You can attack or raise your shield once the movement ends, even while the next dodge is on cooldown.

| Armor weight | Roll distance | Stamina cost | Stamina recovered per second |
| --- | --- | --- | --- |
| Light, up to 4 | 4 blocks | 20 | 25 |
| Medium, over 4 to 8 | 3½ blocks | 25 | 20 |
| Heavy, over 8 | 3 blocks | 35 | 16 |

Chestplates and leggings add more weight than helmets and boots of the same material. Check your total after a gear change if you’re running out of stamina.
