# Player Combat Evolved

**Private preview 0.1.0-alpha.33 for Fabric 26.3.** The server checks for the same version on every client before you join. There’s no public download yet.

## Attacks

| Action | What happens |
| --- | --- |
| Left-click with a sword | Swing immediately. Early hits deal reduced damage to one target. Wait for a full swing to sweep nearby targets, including animals. |
| Hold right-click with a sword | Release when the meter fills to lunge up to two blocks and thrust at one target. |
| Hold right-click with an axe | Release at full charge to throw it. Pick it up where it lands, or enchant it with Loyalty to bring it back. |
| Crouch with a shield equipped | Raise the shield automatically. Blocking still wears down the shield. |
| Hold a fully drawn bow | You can hold the shot as long as you want. Accuracy starts dropping two seconds after full draw. |

The circle around your aim shows where the arrow can land. Drawing the bow tightens it. Crouching on the ground halves the spread. In midair the circle widens, even if you hold crouch.

A crossbow shows a small circle while loading and when loaded. Bolts have no random spread. Multishot keeps its usual fan and arrows still drop over distance.

A sword can hit a mob’s legs through a low opening even when its head is behind a wall. A full swing checks each nearby target separately. The sweep can catch another mob through the gap while a solid wall shields the one beside it.

Watch where you swing. A sweep can hit your own pets, and thrown axes and tridents can strike them too. Attacks and snowball knockback against other players follow the server’s PvP and friendly fire rules.

## When should I release?

Sword thrusts and axe throws take **0.6 seconds** to charge once your swing recovers. Release right-click when the two halves below the crosshair form a solid gold diamond. You can hold the charge as long as you like. A short tap won’t launch an attack.

After you let go, the server decides whether the attack lands. If its reply is delayed, your weapon stays raised for at most one attack animation.

**If the diamond overlaps the vanilla attack indicator**, set `cueOffset=23` in `config/footwork-client.properties` and restart Minecraft. Neofactum 1.3.1 already uses this setting. The mod defaults to 15 and accepts 8 to 60. Higher values move the diamond down.

## Why didn’t I move?

On level ground, a full thrust moves you up to **2 blocks** over three ticks in the direction you’re looking. It stops before the target or a wall. Jumping, swimming and releasing early all prevent the lunge. You can still take damage while lunging.

Hit or miss, the normal attack meter starts refilling **three ticks (0.15 seconds)** after release, as the sword retracts. Clicking early still deals reduced damage without a sweep. If you switch weapons during a charge, the new weapon starts its own charge.

## Dodging

Look for **Dodge** under **Controls → Key Binds → Player Combat Evolved**. Hold a direction and dodge to roll. With no direction held, you take a shorter step back. You can attack or raise your shield once the movement ends, even while the next dodge is on cooldown.

The arrow refills while you recover and disappears when you can dodge again. A successful dodge costs exhaustion. Pressing Dodge during recovery costs nothing.

| Armor weight | Roll distance | Exhaustion | Recovery |
| --- | --- | --- | --- |
| Light, up to 4 | 4 blocks | 1 | 0.8 seconds |
| Medium, over 4 to 8 | 3½ blocks | 2 | 1.2 seconds |
| Heavy, over 8 | 3 blocks | 3 | 1.6 seconds |

By default, four exhaustion costs one point of saturation, or half a hunger icon once saturation runs out. Chestplates and leggings add more weight than helmets and boots of the same material. Hover over the weight above your offhand slot to see your total.
