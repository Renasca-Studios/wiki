# Configuration

Afflicta requires **Minecraft Java 26.3**, Java 25, Fabric Loader 0.20.1 or newer and Fabric API. Install the same build on the server and every client. In singleplayer, install it in your client profile. Back up the world before trying an alpha build.

## Turn off mob abilities

After the first world load, edit `config/status_plus.properties` on the server or in your singleplayer instance. The file keeps Afflicta's original internal name.

```properties
mobEffectsEnabled=false
```

Restart the server or reopen the world. Set the value back to `true` to restore the default.

This stops the [extra mob attacks](Mob-Attacks.md). Vanilla attacks still deal damage and existing effects expire normally. Players can still brew potions, build Shock and gain Bulwark from Guard. Other mods can still apply Afflicta effects.

## Optional mods

Afflicta works on its own. For this preview, pair **Afflicta alpha.17** with **Regalia beta.20** and Trinkets Updated 4.2.1. Existing Rainmaker rings become [Thunderbolt Rings](Combat.md#chain-lightning).

With a **Bitter Root Ring**, eating clears one harmful effect every ten seconds. Shock and Overloaded cannot be cleansed. Clearing Corrosion restores the armor points it took away. Food restores half as much hunger while you wear the ring.

The **Enamel Ring** blocks new levels of Corroded while worn. It has no cooldown. Milk still clears existing levels.

The particle artwork ships with the mod. Your Minecraft particle setting controls how much you see.
