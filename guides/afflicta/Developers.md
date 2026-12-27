# Using Boons & Blights as a library

Call `AfflictaApi` on the server thread. The server owns the levels, timers and damage. The same jar on each client supplies the icons, particles, sounds and health display.

## Add the dependency

Use the jar that matches your project. For 26.4.1, use `afflicta-0.1.0-beta.6+26.4.jar`. The example below uses the 26.3 jar. Use Java 25, Fabric Loader 0.20.1 or later and Fabric API. Place your copy of the preview jar in your project’s `libs` directory. Add this dependency to `build.gradle` in a 26.3 Fabric Loom project.

```groovy
dependencies {
    implementation files('libs/afflicta-0.1.0-beta.6+26.3.jar')
}
```

Add `"status_plus": ">=0.1.0-beta.1"` inside `depends` in your `fabric.mod.json`. Install Boons & Blights separately on both sides. Keep its classes out of your jar. Clients must match the server's exact Boons & Blights version.

## Choose the sources

In `config/status_plus.properties`, set `libraryOnly=true` and restart the game or dedicated server. This turns off Boons & Blights's own sources, including weapon hits, mob abilities, lightning, brewing and drinking Dragon's Breath. Integrations can still grant effects. Existing timers continue to run.

Leave `libraryOnly=false` and set `mobEffectsEnabled=false` to disable only the extra mob abilities. Both switches belong to the server. Their defaults are `false` and `true` respectively.

## Apply an effect

Call the following method once when your projectile hits a living target. Pass the shooter as the attacker. A successful third level arms the lightning strike with its one-second warning.

```java
import net.minecraft.world.entity.LivingEntity;
import studio.renasca.statusplus.api.AfflictaApi;

public final class StormShot {
    public static boolean onImpact(LivingEntity shooter, LivingEntity target) {
        return AfflictaApi.shock(shooter, target, 1);
    }
}
```

Use the API to apply a dose so the timer, immunity and visual cue agree. Levels start at one. For example, `AfflictaApi.level(target, AfflictaApi.Effect.CURSE)` returns zero if the target has no locked hearts.

| Call | Behavior |
| --- | --- |
| `shock(attacker, target, levels)` | Add Shock and check the threshold. Returns whether the application succeeded. |
| `bulwark(target, levels)` | Protect against one damaging hit, up to level III. |
| `corrode(attacker, target, levels)` | Reduce effective armor. For an environmental source, pass the target twice. |
| `expose(target)` | Open a four-second window for the next direct hit. |
| `curse(target)` | Call after damage. Locks exactly the missing HP for 60 seconds. Existing locks retain their deadlines. Full health, Endermen, the Ender Dragon and Curse immunity prevent new locks. |
| `sporeContact(player)` | Call every tick a ServerPlayer touches spores. Stop on exit. |
| `level(target, effect)` | Read the displayed level or zero. |
| `cleanse(target, effect)` | Clear the effect and its timers. Shock and Overloaded reject cleansing. |
| `libraryOnly()` | Check whether built-in sources are disabled. |

Curse uses a single deadline for all locked HP. Applying it again refreshes that deadline even when the locked amount stays the same. The API returns 1 while health is locked and 0 otherwise. Milk clears the lock without healing. The original `Blights.lockHeart(target)` entry point follows the same rules.

The `Effect` constants are `SHOCK`, `OVERLOADED`, `BULWARK`, `CORRODED`, `EXPOSED`, `CURSE` and `SPORE_SICKNESS`. Use `effect.holder()` to look up an effect for display.

For optional integration, check `FabricLoader.getInstance().isModLoaded("status_plus")` before calling a separate class that imports Boons & Blights. Test your mod with the jar absent as well as in library mode.
