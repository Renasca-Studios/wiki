# The Illager War

Illagers are no longer a loose scatter - they belong to one of five rival factions, each with a doctrine that shapes both their positioning in combat and their raid behavior.

## The Factions

| Faction | Doctrine | Rival |
|---------|----------|-------|
| **Black Horn** | Hunt | Pale Axe |
| **Pale Axe** | Siege | Black Horn |
| **Red Ledger** | Command | Ash Banner |
| **Ash Banner** | Burn | Red Ledger |
| **Iron Choir** | Ambush | (self - no peer) |

## Doctrine effects

### Positioning (in combat, via IllagerDoctrineGoal)

- **Hunt** (Black Horn): all roles aggressively close distance when target is >10 blocks away. Pursuers, not skirmishers.
- **Siege** (Pale Axe): bruisers always press the assault instead of holding a line. Heavy infantry that don't wait.
- **Ambush** (Iron Choir): non-bruisers flank wide (11-block radius) to strike from concealment.
- **Burn** (Ash Banner): markers and support push closer (6-block radius) to ignite.
- **Command** (Red Ledger): markers and leaders hold a tight forward firing line at 8 blocks.

### Raid assault buffs (via IllagerRaidAssaultGoal)

Active during raids when the squad has selected a priority target (villager or iron golem):

- **Hunt**: bruisers and skirmishers get **Speed II** (4 sec) instead of Speed I.
- **Siege**: bruisers get **Strength I + Resistance I** (4 sec) - heavy infantry that hit and don't fall.
- **Command**: at squad size 2+, every member gets **Strength I**; bruisers and leaders also get **Resistance I**.
- **Burn**: ignites villager priority targets for 3 seconds. Bruisers and skirmishers also briefly ignite their engagement target (golem or player) for 2 seconds.
- **Ambush**: every squadmate gets **Speed II + Strength I** (4 sec) - the ambush burst.

## Rivalries

When a revenge patrol spawns for one faction (see Grudges), there's a chance a small rival patrol intercepts it on the way - a three-way fight you can turn to your advantage. Iron Choir is self-rival and never participates in intercepts in either direction.

Rival interception also applies to vanilla raids: a medium-or-higher ominous raid can attract a rival patrol that targets the raiders rather than the player.

## Faction Territories

A faction "owns" the area around its seats and camps, and any patch of world with a meaningful cluster of its members. Killing a faction member inside their own territory is a deeper offense and counts harder against you. Killing them inside their rival's territory hits softer — the locals appreciate the cull.

## Heat and Forgiveness

Faction heat is the per-player pressure that drives bounty hunters and revenge escalation. Three ways to reduce it:

- **Time**: a player who stays out of a faction's affairs cools off passively at ~1 heat per 10 seconds of online time per faction. Full cool-down from max takes roughly 20 minutes online. Offline time does not count.
- **Rival kills**: killing a named member of a faction's rival reduces that faction's heat against you ("enemy of my enemy"). Iron Choir is self-rival and never benefits anyone.
- **Warmarshal kill**: breaks the seat of power and ends grudges from that mansion.

## Strongholds

Mansions and pillager outposts are treated as faction seats:
- **Mansion**: a faction's capital, with garrison illagers stamped at the `mansionGarrisonFloor` difficulty regardless of regional pressure. Each mansion crowns exactly one **Warmarshal** - a named apex boss, forced to difficulty 1.0, given heavy boss-tier health/damage and Strength, with the full command-AI kit. With Illager Invasion installed, the Invoker is chosen when present; fallback boss residents are only used if no Invoker is detected. Killing a Warmarshal breaks that seat of power, so later cleanup kills there do not create fresh heat or revenge grudges.
- **Pillager Outpost**: a faction camp, with a lower `outpostGarrisonFloor` than mansions but the same faction-loadout treatment.

Mansion residents are stamped on entity load (since they're saved with the structure, not naturally spawned). Outpost pillagers are stamped on spawn via the SpawnDirector hook.

## Grudges

Wound a named illager (with a custom name from the identity system) and let it live - it remembers.

- The wounded illager flees rather than dies.
- Days later, that named illager returns at the head of a small revenge patrol, headed for **the very spot the wound was dealt**.
- A revenge patrol can itself be intercepted by a rival faction (see Rivalries above).
- In multiplayer, nearby participating players can share the grudge and faction heat consequences. Revenge patrol size can scale with nearby active players.

Grudges persist on the player attachment and copy across death.

## Nemesis scars *(1.4.0)*

A named survivor that escapes you comes back **adapted to how you fought it**:

| You killed its ally with | It returns |
|---|---|
| Fire | immune to fire |
| Arrows | in a Projectile Protection helmet |
| Melee | no longer staggering (knockback resistance) |
| Explosions | in a Blast Protection chestplate |

Every adaptation is functional rather than cosmetic, and the revenge party announces what changed, so the causal link back to your own tactics is explicit. `/warband intel` lists each survivor's scar alongside its anger and attempts.

A survivor keeps the scar it earned unless a later fight teaches it a different lesson - a scarless encounter never disarms an established nemesis. Grudges saved before 1.4.0 load normally with no scar.

## Bounty Hunters

Anger a faction enough through repeated killings of its named members and the faction puts a price on you. A relentless elite enforcer of that faction will spawn and pick up your trail. Lower-stake than the Warmarshal but a dedicated single threat rather than a patrol.

Faction heat is tracked per-player per-faction on the `ILLAGER_REPUTATION` attachment.

Bounty hunters are tuned as a mobile duel:
- Diamond armor, enchanted weapons, and one totem-style revive.
- Hybrid crossbow/sword combat, with the sword swapped in at close range.
- Parkour pillar-building and wind-charge jumps to reach elevated players.
- Slightly smaller scale so two-block gaps are not a free kill spot.
- Ambush hold: when the hunter has closed within ~12 blocks of the target without line of sight, they pause and look around for up to 4 seconds instead of sprinting through — "they were waiting around the corner."

They drop a vanilla bounty payout on death: emeralds and XP bottles, with chances for a golden apple, diamond, or ominous bottle. The reward is meant to make surviving the hunter feel worthwhile without adding a unique item players should seek out and farm.

Patrol captains and Warmarshals additionally drop a **faction-colored trophy banner** with a custom name, so kills feel distinct per faction.

### Raid Finale

A high-ominous raid summons a faction bounty hunter on the final wave to finish the player personally — a dedicated single threat layered on top of the wave, not a replacement for it.

### Raid Predation

Once no villager or iron golem is left to fight, active raiders pillage every animal in range — leashed, named, tamed, baby, the whole farm. The raid is the setpiece, the destruction is the point.

## Equipment and Identity

When stamped, illagers receive:
- A **faction loadout** (gear/banners reflecting their faction's colors).
- A **faction banner** (when applicable).
- A **named identity** if their role and difficulty warrant it. Named illagers are eligible for grudge memory if they survive a fight with you.

## Compatibility

The faction system extends to any mod-added illagers via the `IllagerInvasionCompat` layer. If you have the Illager Invasion mod installed, its custom illagers automatically join the faction system and use the same doctrines.

Built-in structure compatibility:
- **[Illager Invasion](https://modrinth.com/mod/illager-invasion)**: `illagerinvasion:illager_fort` and `illagerinvasion:labyrinth` are faction camps.
- **[The Lost Castle](https://modrinth.com/mod/the-lost-castle)**: `tlc:lost_castle` is a faction seat.
