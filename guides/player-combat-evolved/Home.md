# Players Evolved

You can dodge attacks and throw axes. Your armor's weight affects how far you roll and how hungry you get.

**Private preview 0.1.0-alpha.51.2 for Fabric 26.4.1.** The server checks for the same version on every client before you join. There’s no public download yet.

## Attacks

Find your weapon below for its controls and timing.

| Action | What happens |
| --- | --- |
| Left-click with a sword | Left click swings at once. An early hit deals reduced damage to one target. A fully recovered swing on the ground sweeps, hitting animals too. Cuts in the air hit one target and can still crit, though jumping never guarantees it. |
| Hold right-click with an axe | An empty offhand or an idle shield lets you wind up. Tap (3 blocks) / hold for 0.6 seconds (12 blocks). A torch in your offhand takes priority. Pick up the axe where it lands, or use Loyalty to bring it back. Changing slots cancels the throw. |
| Left-click with a spear | Jab through lined-up targets. You can keep sprinting as you jab. |
| Hold right-click with a spear | Charge as usual. An offhand shield takes priority. |
| Throw a splash or lingering potion | Tap right-click for a normal throw. Hold for half a second and release for a faster, flatter throw that travels farther. |
| Hold a fully drawn bow | You can hold the shot as long as you want. Accuracy starts dropping two seconds after full draw. |

Left click cancels a charging axe, bow, crossbow, trident, splash potion or lingering potion.

### Aiming bows and crossbows

With a bow, the circle around your aim shows where the arrow can land. To make it smaller:

1. Draw the bow fully. The circle tightens as you pull.
2. Crouch on the ground to halve the spread.
3. Release within two seconds of full draw, before accuracy starts to drop.

Shooting in midair widens the circle, even if you hold crouch.

A crossbow shows a small circle while loading and when loaded. Its bolts have no random spread, but they still drop over distance, so aim higher for long shots. Multishot keeps its usual fan.

### Fighting around walls

You can hit a mob's legs with a sword through a low opening, even when its head is behind a wall.

A full swing checks each nearby target separately. If one mob stands in a gap and another stands behind solid wall, the sweep can catch the first while the wall protects the second.

### Pets and other players

Your own pets can be hurt by your sweeps, thrown axes and tridents. Check where they are before you attack.

Attacks and snowball knockback against other players follow the server’s PvP and friendly fire rules.

## Critical hits

You have a **5%** chance to crit with a sword, axe or melee trident. The hit must be fully recovered, so wait between swings. Jumping won't guarantee a crit. When you sweep, only the primary target can take critical damage.

To raise your chance, play with [Traits & Tomes](https://renasca-studios.github.io/wiki/traits-and-tomes/discoveries/). Your first melee crit unlocks **Keen Edge**, and each point you spend on it adds two percentage points. At rank ten your chance reaches 25%.

## Movement

In Neofactum private beta.18, you walk up full blocks without jumping when you move forwards or sideways. This doesn't work while you're backing up, crouching or dodging. If you dodge without pressing a direction, you take a backstep half as long as before.

| | Sprint speed | Swim speed |
| --- | ---: | ---: |
| Light | +10% | +10% |
| Medium | 0% | 0% |
| Heavy | −10% | −10% |

Double tapping forward to sprint is off by default, and you can enable it with `doubleTapSprint=true` in `config/footwork-client.properties`.

## Third-person animations

Your character has new animations for walking, running, swimming and weapon attacks when seen in third person. Press F5 to switch the camera, unless you have changed that key. The client option `thirdPersonAnimations=true` in `config/footwork-client.properties` keeps them on by default. Set it to `false` to turn them off without changing gameplay.

With Shoulder Surfing Reloaded, the aim circle tracks your crosshair while you draw a bow, trident or axe. It also tracks the crosshair while you load a crossbow or hold a loaded one.

## Dodging

Dodge is set to **V** on new installs, and you can change it under **Controls > Key Binds > Players Evolved**, while any binding you already have stays as it is.

- Hold a direction and press Dodge to roll that way.
- Press Dodge with no direction held to take a shorter step back.

You can attack or raise your shield as soon as the movement ends, even while the next dodge is on cooldown.

The gold arrow to the right of your hotbar is always visible, filling upward after a dodge until it's full and you're ready to go again, and it shows your bound key until your first dodge each session.

Lighter armor lets you roll farther, recover sooner and spend less exhaustion.

| Armor weight | Roll distance | Exhaustion | Recovery |
| --- | --- | --- | --- |
| Light, up to 4 | 4 blocks | 0 | 0.8 seconds |
| Medium, over 4 to 8 | 3½ blocks | 1 | 1.2 seconds |
| Heavy, over 8 | 3 blocks | 2 | 1.6 seconds |

### Checking your armor weight

Hover over the weight above your offhand slot to see your total.

A full diamond set weighs **10** and netherite weighs **12**, so both are heavy. Chestplates and leggings add more weight than helmets and boots of the same material. To get down to medium, you can wear a diamond chestplate and leggings with a leather helmet and leather boots, for a total of 7.

### How armor affects hunger

Armor also changes how much exhaustion you build up from movement. Dodges aren't affected by these percentages and always use the costs in the table above.

| Gear | Extra exhaustion from movement |
| --- | ---: |
| No armor | −25% |
| Light | −10% |
| Medium | Normal |
| Heavy | +20% |

By default, four exhaustion costs one point of saturation. Once saturation runs out, it costs half a hunger icon instead.
