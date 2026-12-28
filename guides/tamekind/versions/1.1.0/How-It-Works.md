# Animal behavior

Walk up to animals, feed them while crouching and keep feeding them over time. Trusting animals startle less and may follow you. The sections below cover training, moving cattle and what animals do on their own.

## Approaching a herd

These interactions require Tamekind 1.1.0.

Walk or crouch and the animals stay calm. A sprint aimed within 1.5 blocks of an animal can scare it once you get close.

| Animal | Default distance at which a sprint scares it |
|---|---|
| Wild | Six blocks |
| Full trust | About two blocks |

Your direction of travel matters. Turning the camera toward an animal as you pass does nothing by itself. Animals remember a charge for up to three seconds, though running away from danger can take longer.

A lookout that spots danger turns toward it and gives a pitched call. A brief particle appears above its head. Nearby animals of the same species can respond even if only the lookout saw the threat. Solid cover blocks direct sight.

### Find the new interactions

Feed an animal and open **Advancements → Tamekind**. Hover over the icons for short hints. Only the first feed shows a toast. The goals give no items and make no chat announcements.

- **Sheep** can be steered. With both hands empty, walk directly toward an adult within four blocks and it moves a few blocks ahead. Crouch to get closer without steering. A fence blocks the signal.
- **Pigs** investigate food on the ground within six blocks if they can see and reach it. Try tossing a carrot. You can pick the food back up.
- **Chickens** can hop as they flee.
- **Loud noises** can startle nearby animals. Arrow impacts work within six blocks and explosions within twelve. Set `suddenNoiseEnabled=false` to disable these two triggers.
- **Wild wolves and foxes** can favor wounded prey when choosing between similar targets. They break off a land chase after 15 seconds. They wait ten seconds after a failed pursuit, or two minutes after killing eligible prey, before hunting again. This does not delay a pet wolf defending its owner.

### Teach a dinner bell

Three meals at the same spot teach an animal to come when you ring. This works with cows, sheep, goats, chickens and pigs.

1. Choose a feeding spot within eight blocks of a bell and bring the animal there.
2. Ring the bell, then feed the animal within ten seconds. Look for a musical note. One ring counts once per animal.
3. Wait until it can eat again, then repeat at the same spot with the same bell until it has had three meals.
4. Once the animal is a calm adult, open a path and ring the bell within 32 blocks of it. It has up to 20 seconds to walk back.

Danger and farm protections take priority over the bell.

Regular meals can also bring an animal back at dawn without a bell, unless it already has a home. The feeding spot and lessons are saved, but an active call ends on reload. Set `bellTrainingEnabled=false` to disable meal routines.

### Raise calmer animals

Breed for calm animals and strangers can sprint closer before scaring them. Each generation allows one block closer, down to two blocks after four generations.

- The younger line sets the pace. A fourth-generation animal bred with a wild one gives a first-generation baby.
- From the second generation onward, two meals teach a bell.
- Trust still depends on how each player treats that animal.

### Move cattle through a gate

1. Feed an adult cow wheat, crouching for more trust. Wait between accepted feeds. Clicking during a breeding cooldown earns nothing.
2. When the trust hint appears, wait for the breeding hearts to clear and open a route. For a large cow, open two gates side by side.
3. Empty both hands, crouch and use the cow.
4. Walk ahead. The cow follows you for up to 30 seconds. Up to four visible adult cows within eight blocks can follow the guide.
5. To end the call early, wait at least one second and repeat the gesture on a participating cow. Normal animal behavior resumes, including ordinary trust-based following.

The cows use normal paths and cannot open gates or teleport. Calves keep their own parent-following behavior. Danger takes priority.

With default settings, named, leashed, mounted and breeding animals skip the call. A call also ends if the guide loses trust or the caller leaves. Active calls are never saved.

These settings control calls.

| Setting | Default |
|---|---|
| `followTrustedMinTrust` | 0.5 |
| `followTrustedRadius` | 24 blocks |

Calls also use `herdEnabled`, `trustEnabled`, `followTrustedEnabled` and `followTrustedSpeed`.

## Herds

Herd animals look for their own species within 16 blocks by default. They choose a nearby adult as leader, follow its route and share locations for shelter, grazing and water.

Adults take turns on watch. Look for the animal scanning the area while the others graze.

Babies stay near an adult. A lost calf can call out and search for its parent. An adult guarding an injured baby may approach it even when other animals flee.

## Fear

A distant threat can make an animal stop and watch. As the threat approaches, the animal may freeze, back away and then run. Rabbits and chickens freeze longer and skip the slow retreat. Animals avoid hazards and dead ends when choosing an escape route.

A warning spreads to nearby herd members. They can stay nervous for a while after a predator leaves.

Adults that witness repeated kills may stand their ground. They stop panicking but gain no attack.

## Trust

Crouch when feeding for a larger reward. Growing a baby or healing a pet counts too. Each animal remembers every player separately.

A rejected feed gives no reward. That includes trying to restart an active breeding timer.

| What you do | Effect on trust |
|---|---|
| Feed an animal | Raises it, with more for crouching |
| Feed another animal in its herd | Nearby members can gain a smaller share |
| Stand near a calm animal | Can build it |
| Hit an animal | Costs trust, even if a trusting animal forgives the hit |

A trusting animal may follow you and startles less when you sprint. Trust stays steady for the first half of its duration and fades over the second half. Feeding a mount extends that time.

## Habitat

Animals seek cover in storms, rest in groups and drink at water edges. Heat-sensitive species seek shade. Pigs can wallow.

A completed graze can establish a home. A Game Master can pin the animal's current position with `/tamekind home set`.

When building a pasture, note that poplar leaves provide cover, while wool stairs and slabs count as comfortable ground. Sheep, chickens, cows, pigs, rabbits and foxes graze longer in the Dappled Forest.

Only [grazers](Datapack-Tags.md#entity-tags) eat grass blocks, and only with `minecraft:mob_griefing` enabled.

## Size and temperament

Animals can be skittish, steady, bold or curious. Temperament changes how they react to threats and feeding.

Offspring inherit a size near their parents' average. Leaders can get a small size bonus.

A custom base scale takes priority. This includes non-default bases saved by 1.0.0. If an older version overwrote a custom size, restore it from a backup or set the base again with `/attribute`.

## Predators

Tamekind adds hunting to wild wolves and foxes. [Species tags](Datapack-Tags.md#entity-tags) tell prey what to flee.

Set `predatorTurfConflictEnabled=false` to stop Tamekind's wolf and fox rivalry. Vanilla targeting still applies.

## Farms and distance

Most behaviors run near a player. Use `/tamekind list` to see how many nearby animals are in `FULL`, `SIMPLE`, `SLEEP` or `HIBERNATE`.

Named, leashed, mounted, breeding and tamed animals skip Tamekind movement goals by default. To exclude a whole species, use [the disabled tag](Datapack-Tags.md#entity-tags). Existing memories and saved base sizes remain intact.

See [farm settings](Configuration.md#farm-safety) to change these protections, or [diagnose an animal](Troubleshooting.md) that is not behaving as expected.
