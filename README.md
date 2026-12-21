# Renasca Wiki

[Read the player guides](https://renasca-studios.github.io/wiki/) or search [Regalia's rings and amulets](https://renasca-studios.github.io/wiki/regalia/jewelry/).

| Minecraft mod | Player guide |
| --- | --- |
| Regalia | [Jewelry, builds and controls](guides/regalia/Home.md) |
| Ascendant Armory | [Anvils, stars and permanent upgrades](guides/ascendant-armory/Home.md) |
| Warband | [Squads and mob behavior](guides/warband/Home.md) |
| Dreambound | [Saving and recovering gear](guides/dreambound/Home.md) |
| Tamekind | [Herds and trust](guides/tamekind/Home.md) |
| CullTag | [Name visibility and server settings](guides/culltag/Home.md) |

## Update a guide

Edit Markdown under `guides/`. Keep links relative to the current guide. Run `npm ci`, `npm run build` and `npm test` with Node 22 or newer. Publish the guides and rebuilt `docs/` together. GitHub Pages serves that directory from the main branch at `/wiki/`.

## Minecraft versions

[Releases](releases.json) lists the latest documented file for each Minecraft version. Each entry contains a mod version, a map of game versions to download IDs, and optionally a shared older guide. The first entry uses the current guide. Store older instructions under `guides/<mod>/versions/<mod-version>/`. Warband 1.4.0 shares unchanged pages with 1.5.0. An empty file ID marks a pending download. Update [navigation](sections.mjs) when adding pages.

For the [GitHub wiki](https://github.com/Renasca-Studios/wiki/wiki), clone `https://github.com/Renasca-Studios/wiki.wiki.git` next to this repository. Run `node mirror.mjs ../wiki.wiki` with a clean checkout. Review and push the generated pages to the wiki's master branch. The mirror covers current releases. Use the website for historical pages, search and interactive filters.

The hero and header use [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) under the [SIL Open Font License](docs/assets/pixelify-LICENSE.txt).

© Renasca Studios. [Modpack permissions](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0) apply to official mod jars.
