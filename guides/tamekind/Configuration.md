# Configuration

Tamekind's settings are in `config/tamekind.properties`, which the mod creates on first launch.

To change a setting:

1. Open the file and edit the value. If the key is missing, add it on its own line.
2. Save the file and run `/tamekind reload`.
3. If the reload fails, fix the key named in the message and reload again.

A failed reload keeps every active setting and leaves your file in place for repair. If the file is invalid at startup, Tamekind runs on its built-in defaults until you fix it and reload.

Upgrading preserves your existing file. A successful reload uses the built-in default for any missing key and clears temporary profiles.

## Accepted values

Use `true` or `false` for switches. Numbers must be finite, and both ends of each range below are allowed. Spaces around a value are ignored.

| Settings | Limits |
| --- | --- |
| `shelterSearchRadius`, `grazeSearchRadius`, `drinkSearchRadius` | 0 to 16 blocks horizontally |
| `shelterVerticalRadius` | 0 to 6 blocks above and below |
| `panicCandidateCount`, `panicEscapeDistance`, `panicDropCheckDepth` | 1 to 32 candidates, 1 to 32 blocks away, 0 to 12 blocks down |
| Other configured animal search radii | 0 to 64 blocks. Threat scans stop at 96 blocks after modifiers |
| `fullAiRange`, `simpleAiRange`, `hibernateRange` | 0 to 512 blocks in ascending order, ties allowed |
| `homeReturnMinDistance`, `homeReturnMaxDistance` | 0 to 256 blocks, minimum no greater than maximum |
| Crowd limits, minimum herd sizes, `cullVengeanceThreshold` | 0 to 4096. Set the hard crowd limit to 0 to disable the check. |
| Timers and intervals | 0 to 51,840,000 ticks. Some goals enforce a minimum delay |
| `seasonLengthDays`, `breedingSeason` | 1 to 36,500 days and one of `spring`, `summer`, `autumn`, `winter` or `any` |
| Speed settings, panic multipliers, `stampedeKnockback`, `panicSoundVolume`, `mountFoodTrustMultiplier`, `crouchFeedTrustMultiplier`, `sentinelAlertRadiusMultiplier`, `isolationAlertMultiplier` | 0 to 8, except `limpSpeedMultiplier` which is a fraction |
| Other decimal settings | 0 to 1, including trust gains and thresholds, body condition, size variation, `stampedeHerdScaling` and probabilities |

## Profiles

Try a profile to change the overall feel of the mod without editing the file.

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

Profiles are temporary. The next reload returns to the settings in your file and clears the active preset label. [Opt-in features](#opt-in-systems) have their own settings.

## Common settings

This section covers the settings players change most. The generated file documents the rest.

### Master switches

Set `enabled=false` to stop all Tamekind behaviour. To turn off one system, set its switch to `false`.

| System | Switch |
| --- | --- |
| Herds | `herdEnabled` |
| Alerts | `alertEnabled` |
| Panic | `panicEnabled` |
| Habitat | `habitatEnabled` |
| Trust | `trustEnabled` |
| Stampedes | `stampedeEnabled` |
| Daily rhythm | `dailyRhythmEnabled` |
| Babies staying near adults | `babyAnchoringEnabled` |
| Parents guarding young | `parentGuardEnabled` |
| Returning home | `homeReturnEnabled` |

Set `predatorTurfConflictEnabled=false` to stop wolves and foxes chasing or fleeing each other through Tamekind. Vanilla targeting can still occur.

### Farm safety

**Which animals are left alone?** Five settings protect farm animals and pets from Tamekind movement goals. All default to true.

- `respectLeashedAnimals`
- `respectMountedAnimals`
- `respectNamedAnimals`
- `respectBreedingAnimals`
- `respectTamedAnimals`, which also covers tamed mounts such as horses, llamas and camels

A protected animal won't start a Tamekind movement goal. If it becomes protected partway through one, that goal stops. Feeding and trust can still work.

**Can I limit breeding in a pen?** New configs have no breeding limit. Set `breedingCrowdControlEnabled=true` to add one. Animals in the same pen within `breedingCrowdRadius` (6 blocks) count toward `breedingCrowdHardLimit` (24 by default). The soft limit is ignored.

At the limit, a message explains why the feed failed and you keep your food. You can still feed babies to help them grow and feed pets to heal them.

**Will animals damage grass or crops?** Eating grass blocks and trampling crops both require the `minecraft:mob_griefing` game rule. With the rule off, you can still see animals grazing.

**How far do animals look for farm spots?** Nest visits, wallowing and grass searches use `dailyRhythmEnabled` and `grazeSearchRadius` (5 blocks). A hen can return to a nest she remembers within `herdSearchRadius`.

**How hard does a stampede push?** Only animals fleeing together add force. When several hit a target at once, it takes one combined shove.

**How does passive trust work?** The animal must see you within `idleBondRadius` (8 blocks). Trust builds on the `idleBondTickInterval` timer (600 ticks). `calmerBreedingTrustThreshold` no longer affects riding speed.

**What happens after repeated kills?** With `territorialRetaliationEnabled`, adults count only the kills they see. By default, three kills with no more than five minutes between them trigger a warning of up to 10 ticks. Animals remember that warning for `cullVengeanceTicks` (two minutes by default). More kills refresh the memory without extending the pause.

### Performance

If dense herds cost too much server time, lower `shelterSearchRadius` first. At maximum range, one shelter search can still inspect up to 14,157 positions. Habitat and escape searches skip unloaded chunks.

| Setting | What it controls |
| --- | --- |
| `fullAiRange` (48 blocks) | The range where most behaviour runs |
| `simpleAiRange` and `hibernateRange` | The more distant simulation tiers |
| `shelterSearchRadius` (15) | The width and depth searched for cover |
| `shelterVerticalRadius` | The height searched for cover |

### Opt-in systems

These systems are off until you set their keys to `true`.

| Key | What it adds |
|---|---|
| `conditionEnabled` | With daily rhythm active, completed grazing and drinking restore body condition. Worn animals slow down and decline ordinary breeding without consuming food. Named, leashed, mounted and tamed animals with protected movement skip this penalty because they cannot forage. Low condition never deals damage. |
| `seasonalBreedingEnabled` | Restricts unattended breeding to `breedingSeason` (spring by default). The vanilla pairing check still accepts a pair with a player-fed parent. Use `any` for all seasons. |
| `requireChickenNest` | Restores the previous strict nesting behaviour. Chickens need a block in `tamekind:nest_blocks` below or beside them to lay eggs. |
| `stampedeCropDamageEnabled` | Lets a panicking herd trample crops when mob griefing is on. |

### Debugging

Turn on `debugLogs` to record these details in the log.

- The goal table with collisions, once per config load
- Alpha handovers and the resulting scale
- The source of every hit an animal takes

[Troubleshooting](Troubleshooting.md) covers common problems.
