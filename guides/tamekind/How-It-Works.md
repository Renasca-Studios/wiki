# Animal behavior

Walk up slowly, feed animals while crouching and stay where they can see you. They remember how you treat them, and a trusting animal may follow you.

## Approaching a herd

Walk or crouch to approach without startling animals.

A sprint can scare an animal if you are heading within 1.5 blocks of it when you get close. A wild animal reacts at six blocks by default. At full trust, that distance falls to about two.

Your direction of travel matters. Turning the camera toward an animal as you pass does nothing by itself. Animals remember a charge for up to three seconds, though running away from danger can take longer.

If a lookout spots danger, it turns toward the threat and gives a pitched call. A brief particle appears above its head. Nearby herds can hear the alarm, even across species. Solid cover blocks direct sight.

## Farm routines

| Watch for | What happens |
| --- | --- |
| Chickens near laying time | A hen remembers a reachable hay bale and returns to it. Without hay she still lays on schedule by default. |
| Pigs near mud | They walk over and kick up flecks of mud as they wallow. |
| Sheared sheep | They look for grass or edible plants. Eating regrows their wool. |
| Horses, donkeys and mules | They travel together as one herd. |
| Young animals near predators | Adults can step between their young and the threat. |
| Alarms | A cow can warn a flock of sheep within 16 blocks. A sheep must see the predator itself to pass on the warning. |
| Repeated kills | Adults must see both the victim and the killer. After three kills they can face the threat for up to half a second before running. Further kills during the alarm won’t keep them still. |
| Passive trust | A calm animal bonds with the closest player it can see within eight blocks. An owned animal only bonds with its owner. |
| Riding | At 20% trust a mount gains 3% of its base speed. At full trust it gains 15%. Dismounting removes the bonus. |

### Try it in game

Feed an animal and open **Advancements → Tamekind**. Hover over the icons for short hints. Only the first feed shows a toast. The goals give no items and make no chat announcements.

**Steer sheep.** Empty both hands and walk directly toward an adult within four blocks. The sheep moves a few blocks ahead. Crouch to get closer without steering. A fence blocks the signal.

**Tempt a pig.** Toss a carrot within six blocks. Pigs investigate food on the ground if they can see and reach it. You can pick the food back up.

**Startle chickens.** They can hop as they flee. Arrow impacts within six blocks and explosions within twelve can startle nearby animals. Set `suddenNoiseEnabled=false` to disable these two triggers.

**Watch a hunt.** Wild wolves and foxes can favor wounded prey when choosing between similar targets. See [Predators](#predators) for how long they chase and rest.

### Raise calmer animals

Breed animals over several generations to make them less wary of strangers. Each generation lets a stranger sprint one block closer, down to two blocks after four generations.

The younger line sets the pace. Breeding a fourth-generation animal with a wild one gives a first-generation baby. Trust still depends on how each player treats that animal.

### Move cattle through a gate

1. Feed a cow wheat to build trust.
2. Hold wheat or use a lead.
3. Walk the cow through the gate.

Crouching with empty hands and ringing bells no longer call animals.

## Trust

An animal remembers each player separately.

| What you do | What happens |
| --- | --- |
| Feed an animal | You earn trust. Growing a baby or healing a pet counts. |
| Crouch while feeding | You earn a larger reward. |
| Feed near its herd | Nearby members that can see you may gain a smaller share. Walls, floors and fences block it. |
| Stand near a calm animal | You can build trust without feeding it. |
| Try a feed it rejects | You earn nothing. This includes trying to restart an active breeding timer. |
| Hit an animal | You lose trust, even if it forgives the hit. |

A trusting animal may follow you, startle less when you sprint and forgive a hit.

Trust stays steady for ten minutes and fades over the next ten. Feeding a mount extends each period to forty minutes.

A small puff of smoke warns you when trust drops below the follow threshold. Only you see it, and you must be within follow range and in sight of the animal.

## Herds

Most herd animals look for their own species within 16 blocks. Horses, donkeys and mules share one herd.

The herd chooses a nearby adult as leader and follows its route. Members share locations for shelter, grazing and water. Watch duty rotates among adults.

Babies stay near an adult. A lost calf can call out and search for its parent. An adult guarding an injured baby may approach it even when other animals flee.

## Fear

As a distant threat approaches, an animal can react in stages.

1. It stops and watches.
2. It may freeze.
3. It backs away.
4. It runs, avoiding hazards and dead ends.

Rabbits and chickens freeze longer and skip the slow retreat.

A warning spreads to nearby herd members. After repeated kills, adults that saw the killer and victim may face the killer briefly before fleeing. Parents can still defend their young.

When a herd stampedes, only animals fleeing together add force. Several collisions in one tick give each target one combined shove.

## Habitat

Animals seek cover in storms, rest in groups and drink at water edges. Heat-sensitive species seek shade, and pigs can wallow.

**Shelter and rest.** Poplar leaves provide cover. Wool stairs and slabs count as comfortable ground.

**Home.** A completed graze can establish a home. A Game Master can pin the animal's current position with `/tamekind home set`.

**Grazing.** Sheep, chickens, cows, pigs, rabbits and foxes graze longer in the Dappled Forest. Only [grazers](Datapack-Tags.md#entity-tags) eat grass blocks, and only with `minecraft:mob_griefing` enabled.

**Cold hazards.** In 26.4 and 26.4.1, animals avoid [brittle ice and icicles](Datapack-Tags.md#block-tags). They also recognize the Frostbite as a predator.

## Predators

Wild wolves and foxes hunt under Tamekind. They break off a land chase after 15 seconds. They then wait before hunting again.

| Last hunt | Wait |
| --- | --- |
| The pursuit failed | Ten seconds |
| They killed eligible prey | Two minutes |

This wait does not delay a pet wolf defending its owner.

[Species tags](Datapack-Tags.md#entity-tags) tell prey what to flee. Set `predatorTurfConflictEnabled=false` to stop Tamekind's wolf and fox rivalry. Vanilla targeting still applies.

## Size and temperament

Animals can be skittish, steady, bold or curious. Each temperament reacts to threats and feeding differently.

Offspring inherit a size near their parents' average. Leaders can get a small size bonus.

A custom base scale takes priority. This includes non-default bases saved by 1.0.0. If an older version overwrote a custom size, restore it from a backup or set the base again with `/attribute`.

## Farms and distance

Most behaviors run near a player. Use `/tamekind list` to see how many nearby animals are in `FULL`, `SIMPLE`, `SLEEP` or `HIBERNATE`.

Named, leashed, mounted, breeding and tamed animals skip Tamekind movement goals by default. You can change this in [farm settings](Configuration.md#farm-safety).

To exclude a full species, use [the disabled tag](Datapack-Tags.md#entity-tags). Existing memories and saved base sizes remain intact.

If an animal isn't behaving as described here, [diagnose it](Troubleshooting.md).
