# Animal behavior

## Approaching a herd

Walk or crouch to approach without startling animals. A sprint aimed within 1.5 blocks of an animal can scare it when you get close. For a wild animal the default distance is six blocks, falling to about two at full trust. Your direction of travel matters. Turning the camera toward an animal as you pass does nothing by itself. A charge is remembered for up to three seconds. Running away from danger can take longer.

A lookout that spots danger turns toward it and gives a pitched call with a brief particle above its head. Nearby herds can hear the alarm, even across species. Solid cover blocks direct sight.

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

Feeding trust no longer spreads through walls, floors or fences. When a herd stampedes, only animals fleeing together add force. Several collisions in one tick give each target one combined shove.

### Try it in game

Feed an animal and open **Advancements → Tamekind**. Hover over the icons for short hints. Only the first feed shows a toast. The goals give no items and make no chat announcements.

- **Sheep** move a few blocks ahead when you walk directly toward an adult within four blocks with both hands empty. Crouch to get closer without steering. A fence blocks the signal.
- **Pigs** investigate food on the ground within six blocks if they can see and reach it. Try tossing a carrot. You can pick the food back up.
- **Chickens** can hop as they flee. Arrow impacts within six blocks and explosions within twelve can startle nearby animals. Set `suddenNoiseEnabled=false` to disable these two triggers.
- **Wild wolves and foxes** can favor wounded prey when choosing between similar targets. They break off a land chase after 15 seconds. They wait ten seconds after a failed pursuit or two minutes after killing eligible prey before hunting again. This does not delay a pet wolf defending its owner.

### Raise calmer animals

Each generation lets a stranger sprint one block closer, down to two blocks after four generations. The younger line sets the pace. Breeding a fourth-generation animal with a wild one gives a first-generation baby. Trust still depends on how each player treats that animal.

### Move cattle through a gate

Feed a cow wheat to build trust. To move it through a gate, hold wheat or use a lead. Crouching with empty hands and ringing bells no longer call animals.

## Herds

Most herd animals look for their own species within 16 blocks. Horses, donkeys and mules share one herd. The herd chooses a nearby adult as leader, follows its route and shares locations for shelter, grazing and water. Watch duty rotates among adults.

Babies stay near an adult. A lost calf can call out and search for its parent. An adult guarding an injured baby may approach it even when other animals flee.

## Fear

A distant threat can make an animal stop and watch. As the threat approaches, it may freeze, back away and then run. Rabbits and chickens freeze longer and skip the slow retreat. Animals avoid hazards and dead ends when choosing an escape route.

A warning spreads to nearby herd members. After repeated kills, adults that saw the killer and victim may face the killer briefly before fleeing. Parents can still defend their young.

## Trust

An animal remembers each player separately. Crouch when feeding for a larger reward. Growing a baby or healing a pet counts. A rejected feed, including an attempt to restart an active breeding timer, gives no reward.

Nearby herd members can gain a smaller share if they can see you. Standing near a calm animal can also build trust. A trusting animal may follow you, startle less when you sprint and forgive a hit. Hitting it still costs trust.

Trust stays steady for ten minutes and fades over the next ten. Feeding a mount extends each period to forty minutes. A small puff of smoke warns you when trust drops below the follow threshold. Only you see it, within follow range and in sight of the animal.

## Habitat

Animals seek cover in storms, rest in groups and drink at water edges. Heat-sensitive species seek shade. Pigs can wallow. A completed graze can establish a home. A Game Master can pin the animal's current position with `/tamekind home set`.

Poplar leaves provide cover. Wool stairs and slabs count as comfortable ground. Sheep, chickens, cows, pigs, rabbits and foxes graze longer in the Dappled Forest. Only [grazers](Datapack-Tags.md#entity-tags) eat grass blocks, and only with `minecraft:mob_griefing` enabled.

In 26.4 and 26.4.1, animals avoid [brittle ice and icicles](Datapack-Tags.md#block-tags). They also recognize the Frostbite as a predator.

## Size and temperament

Skittish, steady, bold and curious animals react to threats and feeding differently. Offspring inherit a size near their parents' average. Leaders can get a small size bonus.

A custom base scale takes priority. This includes non-default bases saved by 1.0.0. If an older version overwrote a custom size, restore it from a backup or set the base again with `/attribute`.

## Predators

[Species tags](Datapack-Tags.md#entity-tags) tell prey what to flee. Tamekind adds hunting to wild wolves and foxes. Set `predatorTurfConflictEnabled=false` to stop Tamekind's wolf and fox rivalry. Vanilla targeting still applies.

## Farms and distance

Most behaviors run near a player. Use `/tamekind list` to see how many nearby animals are in `FULL`, `SIMPLE`, `SLEEP` or `HIBERNATE`.

Named, leashed, mounted, breeding and tamed animals skip Tamekind movement goals by default. For a full species exclusion, use [the disabled tag](Datapack-Tags.md#entity-tags). Existing memories and saved base sizes remain intact.

[Farm settings](Configuration.md#farm-safety) | [Diagnose an animal](Troubleshooting.md)
