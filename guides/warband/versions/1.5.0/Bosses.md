# Bosses

The Wither and Ender Dragon gain Warband phase abilities on top of their vanilla behavior. None of vanilla is replaced - the abilities slot in around the existing AI.

## Toggles

`witherAbilitiesEnabled` and `enderDragonAbilitiesEnabled` can disable each boss independently. The legacy `bossAbilitiesEnabled` key is still honored as the default for both.

### Mod compatibility

If [True Ending](https://modrinth.com/mod/true-ending) is loaded — either as the Fabric mod or as the datapack — Warband automatically suppresses its own Ender Dragon abilities so True Ending's dragon overhaul runs unobstructed. Wither abilities are unaffected. Datapack detection re-checks on `/reload`.

## Wither

Three combat phases keyed to health thresholds. There's an 18-second spawn grace where Wither abilities don't fire (to preserve the vanilla summon-explosion sequence).

### Opening (>50% HP)
Every 6-10 seconds, alternates between:
- **Wither Dash**: lunges forward at the target, dealing damage in a 6x5x6 area on impact and applying Wither II for 5 seconds.
- **Skull Barrage**: fires 8 wither skulls in a coordinated volley.

### Phase Two (<=50% HP, one-shot transition)
- **Wither Nova**: a one-time explosion at the wither's position. Soul Fire Flame particles, 20x12x20 blast radius, damage falling off with distance (minimum 3 HP at intensity 1.0). Applies Wither II (8 sec) and a strong knockback shove.
- Summons 4 Wither Skeletons as minions (allied to the wither - friendly fire suppressed). They get Speed I.

### Last Stand (<=18% HP, one-shot transition)
- Gains **Regeneration II, Resistance II, Speed I** for ~10-18 seconds.
- Casts a target-focused soul-flame barrage in 6 streaming lanes.
- Fires a 12-skull barrage at the player.
- Immediately follows with a Wither Dash.

After Last Stand, attack cadence remains fast (~3-5 second cooldown).

## Ender Dragon

Pre-mapped phases on top of vanilla, with vanilla phase manager respected.

### Opening (>60% HP)
- Forced into vanilla `STRAFE_PLAYER` phase between attacks (no more roaming).
- Every ~4-6 seconds, picks one of three attacks:
  - **Charge** (most common): triggers vanilla `CHARGING_PLAYER` phase with a player-position target. Damage in a 9x6x9 zone on impact (~12 HP at full intensity).
  - **Ender Gale**: ranged pull-toward-target effect.
  - **Breath Line**: streams a damaging line toward the target. **Range-clamped to 32 blocks** (no more ghost damage from the dragon being on the other side of the island).

### Phase Two (<=60% HP)
Adds **Blink** to the rotation. Blink:
1. Dragon freezes in place for 34 ticks (1.7 seconds), pinned via per-tick position reset so vanilla AI doesn't drag it.
2. Reappears 18 blocks behind the target, 10 blocks up.
3. Resumes attack rotation.

Blink is on a separate ~45-70 second cooldown.

### Last Stand (<=25% HP)
Attack cooldown compresses from 4-7 seconds to 2.75-5 seconds. Same rotation, just relentless.

## Notes

- All boss damage values listed above are the values used by Warband abilities.
- The wither's nova has a minimum damage floor of 3 HP so close-range targets always take a hit.
- Dragon `Breath Line` damage falls off with distance but the per-segment AABBs all check at 4 HP magic damage.
