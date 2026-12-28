# Bosses

The Wither and Ender Dragon keep their vanilla AI and gain extra attacks that change as their health drops.

| Boss | Opening | Phase Two | Last Stand |
|------|---------|-----------|------------|
| Wither | Above 50% HP | 50% HP or below | 18% HP or below |
| Ender Dragon | Above 60% HP | 60% HP or below | 25% HP or below |

## Wither

Warband's Wither abilities stay inactive for the first 18 seconds after it spawns. This leaves the vanilla summoning explosion intact.

### Opening (>50% HP)
Every 6-10 seconds the Wither alternates between two attacks.

- **Wither Dash** lunges at its target. The impact damages a 6x5x6 area and applies Wither II for 5 seconds.
- **Skull Barrage** fires 8 wither skulls in one volley.

### Phase Two (<=50% HP, one-shot transition)
Two things happen once, when the Wither reaches half health.

- **Wither Nova** explodes at the Wither's position with a 20x12x20 blast radius and Soul Fire Flame particles. It applies Wither II for 8 seconds and a strong knockback. Damage falls off with distance, with a minimum of 3 HP at intensity 1.0.
- **Four Wither Skeletons** arrive with Speed I. They are allied to the Wither, so the two sides cannot hurt each other with friendly fire.

### Last Stand (<=18% HP, one-shot transition)
The Wither gains **Regeneration II, Resistance II and Speed I** for about 10-18 seconds, then attacks in this order.

1. A soul-flame barrage streams at its target in 6 lanes.
2. A barrage of 12 skulls is fired at the player.
3. A Wither Dash follows immediately.

Its attacks stay fast for the rest of the fight, with a cooldown of about 3-5 seconds.

## Ender Dragon

These phases run on top of the vanilla fight and respect the vanilla phase manager.

### Opening (>60% HP)
The dragon stops roaming between attacks and stays in the vanilla `STRAFE_PLAYER` phase. Every 4-6 seconds or so it picks one of three attacks.

- **Charge** is the most common. The dragon enters the vanilla `CHARGING_PLAYER` phase, aims at the player's position and damages a 9x6x9 zone on impact, for about 12 HP at full intensity.
- **Ender Gale** is a ranged effect that pulls toward the target.
- **Breath Line** streams a damaging line toward the target. Its range is **limited to 32 blocks**, so it cannot hurt you from the other side of the island.

### Phase Two (<=60% HP)
The dragon adds **Blink** to its attacks, on a separate cooldown of about 45-70 seconds.

1. The dragon freezes in place for 34 ticks (1.7 seconds). Its position is reset every tick so vanilla AI cannot move it.
2. It reappears 18 blocks behind the target and 10 blocks up.
3. It resumes its normal attacks.

When the dragon freezes, get ready to turn around.

### Last Stand (<=25% HP)
The attacks stay the same but come faster. The cooldown drops from 4-7 seconds to 2.75-5 seconds.

## Toggles

Use `witherAbilitiesEnabled` and `enderDragonAbilitiesEnabled` to turn off either boss's abilities independently. The older `bossAbilitiesEnabled` key still works as the default for both.

### Mod compatibility

If [True Ending](https://modrinth.com/mod/true-ending) is loaded, Warband turns off its own Ender Dragon abilities so True Ending controls that fight. This works for both the Fabric mod and the datapack, and `/reload` checks for the datapack again. Wither abilities are unaffected.

## Notes

- The damage values on this page are the ones used by Warband's abilities.
- Wither Nova's 3 HP minimum means a target at close range always takes a hit.
- Breath Line damage falls off with distance. Each segment of the line has its own hitbox (AABB) that checks at 4 HP magic damage.
