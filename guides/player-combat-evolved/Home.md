# Player Combat Evolved

**Private preview 0.1.0-alpha.37 for Fabric 26.4.1.** The server checks for the same version on every client before you join. There’s no public download yet.

## Attacks

| Action | What happens |
| --- | --- |
| Left-click with a sword | Swing immediately. Early hits deal reduced damage to one target. Wait for a full swing to sweep nearby targets, including animals. |
| Right-click with a shield and an empty main hand | Block. Crouching alone leaves your shield down. |
| Hold right-click with an axe | An empty offhand or an idle shield lets you wind up. Release after 0.6 seconds to throw. A torch in your offhand takes priority. Pick up the axe where it lands, or use Loyalty to bring it back. Changing slots cancels the throw. |
| Left-click with a spear | Jab through lined-up targets. You can keep sprinting as you jab. |
| Hold right-click with a spear | Charge as usual. An offhand shield takes priority. |
| Throw a splash or lingering potion | Tap right-click for a normal throw. Hold for half a second and release for a faster, flatter throw that travels farther. |
| Hold a fully drawn bow | You can hold the shot as long as you want. Accuracy starts dropping two seconds after full draw. |

The circle around your aim shows where the arrow can land. Drawing the bow tightens it. Crouching on the ground halves the spread. In midair the circle widens, even if you hold crouch.

A crossbow shows a small circle while loading and when loaded. Bolts have no random spread. Multishot keeps its usual fan and arrows still drop over distance.

A sword can hit a mob’s legs through a low opening even when its head is behind a wall. A full swing checks each nearby target separately. The sweep can catch another mob through the gap while a solid wall shields the one beside it.

Watch where you swing. A sweep can hit your own pets, and thrown axes and tridents can strike them too. Attacks and snowball knockback against other players follow the server’s PvP and friendly fire rules.

## Critical hits

A fully recovered hit with a sword, axe or melee trident has a **5%** chance to crit. Jumping won’t guarantee one. Only the primary target of a sweep can take critical damage.

With [Traits & Tomes](https://renasca-studios.github.io/wiki/traits-and-tomes/discoveries/), your first melee crit unlocks **Keen Edge**. Spend a point to add two percentage points to your chance, up to 25% at rank ten.

## Dodging

Look for **Dodge** under **Controls → Key Binds → Player Combat Evolved**. Hold a direction and dodge to roll. With no direction held, you take a shorter step back. You can attack or raise your shield once the movement ends, even while the next dodge is on cooldown.

The arrow refills while you recover and disappears when you can dodge again. A successful dodge costs exhaustion. Pressing Dodge during recovery costs nothing.

| Armor weight | Roll distance | Exhaustion | Recovery |
| --- | --- | --- | --- |
| Light, up to 4 | 4 blocks | 1 | 0.8 seconds |
| Medium, over 4 to 8 | 3½ blocks | 2 | 1.2 seconds |
| Heavy, over 8 | 3 blocks | 3 | 1.6 seconds |

A full diamond set weighs **10** and netherite weighs **12**. Both are heavy. A diamond chestplate and leggings with leather boots and a leather helmet weigh 7, which puts you in medium armor.

| Gear | Extra exhaustion from movement |
| --- | ---: |
| No armor | −25% |
| Light | −10% |
| Medium | Normal |
| Heavy | +20% |

These changes apply to movement. Dodges use the costs in the table above.

By default, four exhaustion costs one point of saturation, or half a hunger icon once saturation runs out. Chestplates and leggings add more weight than helmets and boots of the same material. Hover over the weight above your offhand slot to see your total.
