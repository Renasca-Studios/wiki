# Adding traits

Your mod can add its own traits to the book. A JSON file is enough for a trait that raises a player attribute. Use Java when the trait needs its own gameplay logic.

To set up your project

1. Use Java 25 and the matching Fabric build of Traits & Tomes on both sides.
2. Add a dependency on `traits_and_tomes` in your Fabric metadata.
3. For local development, place the jar in `libs` and add `implementation files("libs/traits_and_tomes-0.1.0-alpha.7+26.4.jar")` in Gradle.
4. Include Fabric API and Pufferfish’s Attributes at runtime.

## Attribute bonuses without Java

Put `traits_and_tomes.json` beside your mod's `fabric.mod.json`. Your mod ID becomes the namespace. This example is for a mod with the ID `trails` and declares two traits.

```json
[
  {
    "path": "brisk",
    "per_rank": 5,
    "unit": "%",
    "starter": true,
    "attribute": "minecraft:movement_speed",
    "operation": "add_multiplied_total"
  },
  {
    "path": "shell",
    "per_rank": 1,
    "attribute": "minecraft:armor",
    "operation": "add_value",
    "awards_point": true
  }
]
```

Brisk has `starter` set, so players see it immediately. Shell stays hidden until an operator or a server function runs `traits @s unlock trails:shell` as a player. A vanilla advancement can call that function when its criteria are met.

Shell also has `awards_point` set, so the first discovery grants an extra point. Later unlocks don't. If you omit both boolean fields, the trait is hidden and gives no bonus point.

Each rank adds the `per_rank` value shown to the player. The operation decides how that number is read.

| Operation | How `per_rank` is read |
| --- | --- |
| `add_value` | Raw units |
| `add_multiplied_base` | Percentage points, so 5 means 5% |
| `add_multiplied_total` | Percentage points, so 5 means 5% |

The attribute must exist and apply to players. Bonuses are transient and follow the player's ranks through spending, reset, login and respawn. Restart after changing definitions.

## Unlock Shell from buried treasure

This example unlocks Shell when a player generates buried treasure loot. It uses a hidden advancement with no display entry, so it adds no advancement tab.

Create `data/trails/advancement/discover_shell.json`.

```json
{
  "criteria": {
    "treasure": {
      "trigger": "minecraft:player_generates_container_loot",
      "conditions": {
        "loot_tables": "minecraft:chests/buried_treasure"
      }
    }
  },
  "rewards": {
    "function": "trails:unlock_shell"
  }
}
```

Then put this single line in `data/trails/function/unlock_shell.mcfunction`.

```mcfunction
traits @s unlock trails:shell
```

To test it

1. Join with matching copies of the add-on on the client and server. Brisk should be visible immediately.
2. Open a fresh buried treasure chest. You should discover Shell and earn one point.
3. Open a second one. It still gives any configured chest XP but can't grant another discovery point.

## Custom events and effects

Use a Java provider when your trait needs its own unlock event or effect. Add `"traits_and_tomes:traits": ["example.TrailTraits"]` to the `entrypoints` object in Fabric metadata, then register your traits in that class. It runs on the common side. This one registers a starter and an unlockable trait.

```java
package example;

import net.minecraft.resources.Identifier;
import studio.renasca.traits.Trait;
import studio.renasca.traits.TraitRegistry;

public final class TrailTraits implements TraitRegistry.Provider {
    public static Trait stamina;
    public static Trait navigator;

    @Override
    public void register(TraitRegistry registry) {
        stamina = registry.starter(Identifier.parse("trails:stamina"), 2, "%");
        navigator = registry.unlockable(Identifier.parse("trails:navigator"), 5, "%", true);
    }
}
```

**To unlock a trait**, call `Traits.unlock(player, TrailTraits.navigator)` from a server callback after the player completes your goal. Import `studio.renasca.traits.Traits` and pass a `ServerPlayer`. The method handles the toast, points and synchronization. It returns true only on the first discovery.

**To look up an existing trait**, call `TraitRegistry.find(Identifier.parse("trails:shell"))` after registration.

**To apply an effect**, write the gameplay logic in your mod and read the player's bonus or rank.

- For a percentage bonus to a movement distance in your mod, use `distance * (1 + TrailTraits.navigator.bonus(player) / 100.0)`.
- For a discrete effect, use `rank(player)`.
- For persistent player attributes, override `refresh(ServerPlayer player)` to reconcile your transient modifiers and remove them at rank zero. Repeated refreshes must give the same result.

## Card and tooltip

Each trait needs a card image and text. For `trails:shell`, put an 80 by 100 PNG in `assets/trails/textures/gui/traits/shell.png`. Define these keys in `assets/trails/lang/en_us.json` and localize them in your other languages.

```json
{
  "trait.trails.shell": "Shell",
  "trait.trails.shell.effect": "Armor",
  "trait.trails.shell.goal": "Find a buried treasure chest."
}
```

Starter traits use the shared starter text. The book shows ten ranks and formats `HP` and `blocks` in the player's language. It shows any other unit string exactly as you wrote it.

## Saves and compatibility

- Keep IDs permanent. The save uses the entire add-on ID and path. Existing built-in keys stay unchanged.
- Never store the result of `ordinal()`.
- Register traits in a deterministic order. Matching mod versions, definitions and order are checked at login.

If a player removes your add-on, its ranks are hidden and the points spent on them stay reserved. The player can get those points back with a Reset Tome or reinstall the add-on to restore the ranks.
