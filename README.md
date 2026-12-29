# Renasca Wiki

[Read the player guides](https://renasca-studios.github.io/wiki/) or search [Regalia's rings and amulets](https://renasca-studios.github.io/wiki/regalia/jewelry/).

[Neofactum pack guide](guides/neofactum/Home.md)

| Minecraft mod | Player guide |
| --- | --- |
| Regalia | [Jewelry, builds and controls](guides/regalia/Home.md) |
| Ascendant Armory | [Anvils, stars and permanent upgrades](guides/ascendant-armory/Home.md) |
| Traits & Tomes | [Leveling, discoveries and tomes](guides/traits-and-tomes/Home.md) (alpha) |
| Boons & Blights | [Combat, brewing and mob attacks](guides/afflicta/Home.md) (beta) |
| Players Evolved | [Attacks, dodging and armor weight](guides/player-combat-evolved/Home.md) (alpha) |
| Heartwatch | [Health, absorption and effects](guides/heartsight/Home.md) (alpha) |
| Warband | [Squads and mob behavior](guides/warband/Home.md) |
| Dreambound | [Saving and recovering gear](guides/dreambound/Home.md) |
| Tamekind | [Herds and trust](guides/tamekind/Home.md) |
| CullTag | [Name visibility and server settings](guides/culltag/Home.md) |

## Update a guide

Edit Markdown under `guides/`. Keep links relative to the current guide. Run `npm ci`, `npm run build` and `npm test` with Node 22 or newer. Publish the guides and rebuilt `docs/` together. GitHub Pages serves that directory from the main branch at `/wiki/`.

Update the guide on every server rollout, even when the build is private. Mark previews and leave their download IDs empty. When a file goes public, verify the jar and publish the guide with the new links on the site and GitHub wiki.

## Minecraft versions

The selector remembers the last manual choice in this browser. A link with `?mc=26.3` takes priority. Choosing **All versions** on the home page clears the preference. Direct downloads use official files listed in [downloads.json](downloads.json). Check the platform file IDs, Minecraft versions and file contents together before updating a release.

For browser tests, install Chromium with `npx playwright-core install chromium --only-shell` and run `npm run test:browser`. To check the deployment, run `npm run test:browser -- https://renasca-studios.github.io/wiki/`.

While CurseForge reviews a file, keep the last approved file ID. If the new jar is on Modrinth, set `curseforgePrevious` to the version available on CurseForge. If both links still use the previous file, set `previous` to its version. Once approved, verify the new file, update the links and remove the fallback label and review notice.

[Releases](releases.json) lists the latest documented file for each Minecraft version. Each entry contains a mod version, a map of game versions to download IDs, and optionally a shared older guide. The first entry uses the current guide. Store older instructions under `guides/<mod>/versions/<mod-version>/`. Warband 1.4.0 shares unchanged pages with 1.5.0. An empty file ID marks a pending download. Update [navigation](sections.mjs) when adding pages.

For the [GitHub wiki](https://github.com/Renasca-Studios/wiki/wiki), clone `https://github.com/Renasca-Studios/wiki.wiki.git` next to this repository. Run `node mirror.mjs ../wiki.wiki` with a clean checkout. Review and push the generated pages to the wiki's master branch. The mirror covers current releases. Use the website for historical pages, search and interactive filters.

The landing page uses [Cinzel](static/fonts/Cinzel-LICENSE.txt) and [Manrope](static/fonts/Manrope-LICENSE.txt). Item tooltips use [Pixelify Sans](docs/assets/pixelify-LICENSE.txt). All three fonts use the SIL Open Font License.

© Renasca Studios. [Modpack permissions](https://gist.github.com/Legendile7/d2354b0fd82cb05616e5eab92ccccdb0) apply to official mod jars.
