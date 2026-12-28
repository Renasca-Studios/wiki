# Configuration

Tamekind's settings are in `config/tamekind.properties`, which it creates on first launch.

1. Open the file and change a value. If the key is missing, add it on its own line.
2. Save the file and run `/tamekind reload`.
3. If the reload fails, fix the key named in the message and reload again.

A failed reload keeps every active setting and leaves your file in place for repair. If the file is invalid at startup, the built-in defaults are active until you fix it.

Upgrading preserves your existing file. A successful reload uses the built-in default for any missing key and clears temporary profiles.

## Common settings

The generated file documents the remaining options.

### Master switches

Set `enabled=false` to stop all Tamekind behavior. To turn off one system, use its own switch.

| System | Switch |
|---|---|
| Herds | `herdEnabled` |
| Alerts | `alertEnabled` |
| Panic | `panicEnabled` |
| Habitat | `habitatEnabled` |
| Trust | `trustEnabled` |
| Stampedes | `stampedeEnabled` |
| Daily rhythm | `dailyRhythmEnabled` |
| Baby anchoring | `babyAnchoringEnabled` |
| Parent guarding | `parentGuardEnabled` |
| Returning home | `homeReturnEnabled` |

`predatorTurfConflictEnabled=false` stops Tamekind's wolf-versus-fox pursuit and flight. Vanilla targeting can still occur.

### Farm safety

**Keeping animals where you put them.** These flags all default to true.

- `respectLeashedAnimals`
- `respectMountedAnimals`
- `respectNamedAnimals`
- `respectBreedingAnimals`
- `respectTamedAnimals`, which also covers tamed mounts such as horses, llamas and camels

They prevent Tamekind movement goals from starting. If an animal becomes exempt while moving, they interrupt its current movement goal. Feeding and trust can still work for these animals.

**Limiting crowded pens.** With `breedingCrowdControlEnabled`, an ordinary feed that would begin breeding first checks how many animals of the same species are nearby. The chance of refusal increases between `breedingCrowdSoftLimit` and `breedingCrowdHardLimit`. You keep the food if the animal refuses. Growth and pet healing remain available.

**Protecting grass and crops.** Grass consumption and crop trampling both require the `minecraft:mob_griefing` game rule. Turn the rule off and you can still see animals grazing.

### Performance

If a large farm slows the server, lower these ranges.

| Setting | What it controls |
|---|---|
| `fullAiRange` | Range where most behavior runs (48 blocks) |
| `simpleAiRange`, `hibernateRange` | More distant tiers |
| `shelterSearchRadius` | Width and depth searched for cover (15) |
| `shelterVerticalRadius` | Height searched for cover |

Lower the horizontal shelter radius first if dense herds cost too much server time. At maximum range one shelter search can still inspect up to 14,157 positions. Habitat and escape searches skip unloaded chunks.

### Opt-in systems

Each of the following defaults to false.

| Key | What it adds |
|---|---|
| `conditionEnabled` | With daily rhythm active, completed grazing and drinking restore body condition. Worn animals slow down and decline ordinary breeding without consuming food. Named, leashed, mounted and tamed animals with protected movement skip this penalty because they cannot forage. Low condition never deals damage. |
| `seasonalBreedingEnabled` | Restricts unattended breeding to `breedingSeason` (spring by default). The vanilla pairing check still accepts a pair with a player-fed parent. Use `any` for all seasons. |
| `requireChickenNest` | Restores the previous strict nesting behaviour. Chickens need a block in `tamekind:nest_blocks` below or beside them to lay eggs. |
| `stampedeCropDamageEnabled` | Lets a panicking herd trample crops when mob griefing is on. |

### Debugging

Turn on `debugLogs` to record three things in the log.

- The goal table with collisions, once per config load
- Alpha handovers with the resulting scale
- The source of every hit an animal takes

See [Troubleshooting](Troubleshooting.md) for when to use it.

## Profiles

Profiles let you try a different overall feel without editing the file. Run one of these commands.

```
/tamekind profile vanilla+
/tamekind profile realism
/tamekind profile simulation
```

| Profile | Character |
|---|---|
| `vanilla+` | short ranges with herding, alerts, panic and trust. Disables habitat, stampedes and daily rhythm |
| `realism` | moderate ranges with habitat, stampedes and daily rhythm |
| `simulation` | wider ranges and more frequent distance checks |

Profiles are temporary presets that change the running game. The next reload reapplies your file settings and clears the active preset label. Opt-in features have their own settings.

## Accepted values

Use `true` or `false` for switches. Numbers must be finite. Spaces around a value are ignored. The lowest and highest numbers in each range are allowed.

| Settings | Limits |
| --- | --- |
| `shelterSearchRadius`, `grazeSearchRadius`, `drinkSearchRadius` | 0 to 16 blocks horizontally |
| `shelterVerticalRadius` | 0 to 6 blocks above and below |
| `panicCandidateCount`, `panicEscapeDistance`, `panicDropCheckDepth` | 1 to 32 candidates, 1 to 32 blocks away, 0 to 12 blocks down |
| Other configured animal search radii | 0 to 64 blocks. Threat scans stop at 96 blocks after modifiers |
| `fullAiRange`, `simpleAiRange`, `hibernateRange` | 0 to 512 blocks in ascending order, ties allowed |
| `homeReturnMinDistance`, `homeReturnMaxDistance` | 0 to 256 blocks, minimum no greater than maximum |
| Crowd limits, minimum herd sizes, `cullVengeanceThreshold` | 0 to 4096. Set the hard crowd limit to 0 to disable the check. Otherwise keep the soft limit at or below the hard limit |
| Timers and intervals | 0 to 51,840,000 ticks. Some goals enforce a minimum delay |
| `seasonLengthDays`, `breedingSeason` | 1 to 36,500 days and one of `spring`, `summer`, `autumn`, `winter` or `any` |
| Speed settings, panic multipliers, `stampedeKnockback`, `panicSoundVolume`, `mountFoodTrustMultiplier`, `crouchFeedTrustMultiplier`, `sentinelAlertRadiusMultiplier`, `isolationAlertMultiplier` | 0 to 8, except `limpSpeedMultiplier` which is a fraction |
| Other decimal settings | 0 to 1, including trust gains and thresholds, body condition, size variation, `stampedeHerdScaling` and probabilities |
