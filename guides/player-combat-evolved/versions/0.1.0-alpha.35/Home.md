# Player Combat Evolved

**Private preview 0.1.0-alpha.35 for Fabric 26.3.** The server checks for the same version on every client before you join. There’s no public download yet.

Block with right-click instead of crouching, throw axes, and dodge out of the way of attacks. If your dodges feel short or slow to recover, [check your armor weight](#dodging). If jumping no longer gives you crits, see [how critical hits work](#critical-hits).

## Attacks

| Action | What happens |
| --- | --- |
| Left-click with a sword | Swing immediately. Early hits deal reduced damage to one target. Wait for a full swing to sweep nearby targets, including animals. |
| Right-click with a shield in your offhand | Block. Crouching alone leaves your shield down. |
| Hold right-click with an axe and an empty offhand | Release after 0.6 seconds to throw. Pick up the axe where it lands, or use Loyalty to bring it back. Changing slots cancels the throw. |
| Left-click with a spear | Jab through lined-up targets. You can keep sprinting as you jab. |
| Hold right-click with a spear | Charge as usual. An offhand shield takes priority. |
| Hold a fully drawn bow | You can hold the shot as long as you want. Accuracy starts dropping two seconds after full draw. |

### Aiming bows and crossbows

The circle around your aim shows where the arrow can land, and it tightens as you draw the bow. For the tightest bow shot, stand on the ground, crouch, draw fully and release within two seconds of reaching full draw. Crouching on the ground halves the spread. Jumping or falling widens the circle, even if you hold crouch.

Crossbows show a small circle while loading and when loaded. Bolts have no random spread, but they still drop over distance. Multishot keeps its usual fan.

### Sword hits through gaps

You can hit a mob’s legs through a low opening even when a wall covers its head. A full swing checks each nearby target separately, so it can catch one mob through the gap while a solid wall protects the mob beside it.

### Pets and other players

Your own pets can be hurt by your sweeps, thrown axes and tridents. Give them room before you attack.

Against other players, attacks and snowball knockback follow the server’s PvP and friendly fire rules.

## Critical hits

You have a **5%** chance to crit with a sword, axe or melee trident. The hit must be fully recovered, and jumping won’t guarantee a crit. When you sweep, only the primary target can take critical damage.

You can raise your chance with [Traits & Tomes](https://renasca-studios.github.io/wiki/traits-and-tomes/discoveries/).

1. Land your first melee crit to unlock **Keen Edge**.
2. Spend a point on it to add two percentage points to your chance.
3. Keep adding points until rank ten, where your chance reaches 25%.

## Dodging

1. Find **Dodge** under **Controls → Key Binds → Player Combat Evolved**.
2. Hold a direction and press Dodge to roll that way. With no direction held, you take a shorter step back.
3. Attack or raise your shield as soon as the movement ends. You don’t have to wait for the next dodge to be ready.

An arrow refills while you recover and disappears when you can dodge again. Only a successful dodge costs exhaustion, so pressing Dodge during recovery costs nothing.

Heavier armor shortens your roll, costs more exhaustion and takes longer to recover from.

| Armor weight | Roll distance | Exhaustion | Recovery |
| --- | --- | --- | --- |
| Light, up to 4 | 4 blocks | 1 | 0.8 seconds |
| Medium, over 4 to 8 | 3½ blocks | 2 | 1.2 seconds |
| Heavy, over 8 | 3 blocks | 3 | 1.6 seconds |

### Checking your armor weight

Hover over the weight above your offhand slot to see your total. Chestplates and leggings add more weight than helmets and boots of the same material, so swapping those two pieces makes the biggest difference.

- A full netherite set weighs **12** and is heavy.
- A full diamond set weighs **10** and is heavy.
- A diamond chestplate and leggings with a leather helmet and leather boots weigh 7, which is medium.

### Hunger from moving in armor

Armor also changes how much exhaustion you build up from movement. Dodges aren’t affected by these percentages and always use the costs in the table above.

| Gear | Extra exhaustion from movement |
| --- | ---: |
| No armor | −25% |
| Light | −10% |
| Medium | Normal |
| Heavy | +20% |

By default, four exhaustion costs one point of saturation. Once saturation runs out, it costs half a hunger icon instead.
