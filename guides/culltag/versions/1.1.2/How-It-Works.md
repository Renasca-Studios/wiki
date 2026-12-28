# How It Works

The server regularly checks whether each player has a clear line to each nearby nametag. If a solid block is in the way, that player stops seeing the nametag through it. Once the line is clear, the nametag comes back on the next check.

## What gets checked

A sweep runs every `check_interval_ticks`. It covers each pair of online players. If `cull_entity_nametags` is on, it also covers each named mob or armour stand near each player.

These cases are skipped before any line of sight test.

| Skipped | What happens |
|---|---|
| Different dimensions | Any hidden nametag between the two is restored |
| Further apart than `max_distance` | Any hidden nametag between the two is restored |
| Spectators, invisible entities and anything past 64 blocks | No test is needed because none of them can have a nametag drawn |

## Why is a nametag hidden when I can see the body?

The test ends at the floating nametag, which sits above the head. It does not end at the eyes.

- A player crouched behind a one-block wall with their tag in plain view keeps the tag.
- A player whose eyes clear a ledge while their tag does not has the tag hidden.

The end point comes from the entity's own `NAME_TAG` attachment, the same point the client uses to draw the name. The view from each side is different, so a pair of players needs two rays, one in each direction.

## Which blocks count as cover?

A block hides a nametag if it has a collision shape and is **not** in the `#culltag:transparent` block tag.

CullTag does not use the game's usual collision raycast. That test asks "would I walk into this" and answers yes for glass, panes and iron bars, which you can see through.

Fluids are ignored, so water and lava never hide a nametag. See [Configuration](Configuration.md) for the blocks in the tag and how to change them.

## How can it work without a client mod?

A vanilla client never draws a sneaking entity's nametag through blocks. CullTag uses that existing rule.

1. The server sends the viewer a metadata packet with the sneaking bit set on the target.
2. The viewer's client hides the nametag behind blocks by itself.
3. While the nametag is hidden, every later metadata packet for that entity is rewritten on its way out, so a routine sync cannot bring the tag back.
4. When sight returns, the server sends the target's real flags.

The hidden player does not look crouched, because the crouch pose comes from a separate field. The client reads the sneaking bit for every entity type, so the same method works for named mobs and armour stands.

## What does it cost the server?

**Checking is steady work.** Everything in range is tested again on every sweep, with no cache in between. An earlier version skipped a pair that was already blocked if neither player had moved. Those pairs stayed hidden forever when a door opened or a block broke, because sight had returned without anyone moving. Testing again is cheap enough to be well worth it.

**Network traffic follows changes.** Packets are only sent when a nametag changes state, so traffic depends on how often things move in and out of cover.

Run `/culltag stats` to see the cost on your server. [Commands](Commands.md) explains each number.
