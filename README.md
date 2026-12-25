# Backlink Full Path

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-backlink-full-path)](https://github.com/mnaoumov/obsidian-backlink-full-path/releases) [![Obsidian downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%27backlink-full-path%27%5D.downloads&label=Obsidian%20downloads)](https://community.obsidian.md/plugins/backlink-full-path) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-backlink-full-path?label=Obsidian)](https://github.com/mnaoumov/obsidian-backlink-full-path/blob/main/manifest.json) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-backlink-full-path)

Shows each backlink in the Backlinks pane by its full folder path, so notes that share a name, such as three notes called `Meeting`, can be told apart.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/films/full-paths.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/mnaoumov/obsidian-backlink-full-path/HEAD/images/films/full-paths.png"><img src="images/films/full-paths.gif" alt="Seven backlinks all named Meeting turn into seven folder paths when the plugin is on, then show relative to a chosen folder and trimmed to the folder that matters" width="600"></picture></a>

<!-- markdownlint-enable MD033 -->

- Every row of the Backlinks pane carries its folder path, beside the note name.
- Paths shown relative to root folders you choose, or trimmed to the last few folders.
- A shortest-unique-path mode that adds parent folders only where names collide.
- A note property, such as `title`, or the folder of a folder note, as the shown name.

## Quick start

1. Install the plugin from [the official Community Plugins repository](https://community.obsidian.md/plugins/backlink-full-path) and enable it.
2. Open any note and its Backlinks pane: each backlink now shows its folder path.

The documentation is an interactive demo vault, with three same-named notes already in place so the ambiguity is in front of you. You can open it by:

1. [Browsing it online](https://mnaoumov.dev/obsidian-backlink-full-path/), with nothing installed.
2. Running the `Backlink Full Path: Open demo vault` command, on desktop.
3. Downloading `backlink-full-path-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-backlink-full-path/releases).

## Feature tour

### Full paths in the Backlinks pane

Obsidian lists each backlink by note name alone, so a `Meeting` note in three project folders shows up as three identical rows. The plugin adds each note's folder path to its row, and highlights the file name within it.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-2.png"><img src="images/screenshots/screenshot-desktop-2.png" alt="Without the plugin: seven notes, all named Meeting" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Backlink full path](https://mnaoumov.dev/obsidian-backlink-full-path/guides/backlink-full-path/)

### Choose how much of the path to show

Nominate root folders and paths under them are shown relative to the root. Set a path depth to keep only the folders closest to the note, or read the path outwards, file name first.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-4.png"><img src="images/screenshots/screenshot-desktop-4.png" alt="Trim long paths to the folder that matters" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Settings](https://mnaoumov.dev/obsidian-backlink-full-path/guides/settings/)

### Shortest unique path

An opt-in mode that starts from the name alone and adds parent folders only where backlink names collide, one folder at a time until they differ. A unique name can stay bare, with no ellipsis.

More: [Settings](https://mnaoumov.dev/obsidian-backlink-full-path/guides/settings/)

### Titles and folder notes

A note property such as `title` can replace the file name. In a folder-note vault, where every backlink would read `index` or `README`, a folder note is shown by its folder's name instead.

More: [Settings](https://mnaoumov.dev/obsidian-backlink-full-path/guides/settings/)

## Documentation

- [Documentation](https://mnaoumov.dev/obsidian-backlink-full-path/): the demo vault as a website, one guide per feature.
- [Settings](https://mnaoumov.dev/obsidian-backlink-full-path/guides/settings/): every option, by the key it is stored under.
- [Debugging](https://mnaoumov.dev/obsidian-lib/guides/debugging/): debug messages for this plugin (id: `backlink-full-path`) are hidden by default.
- [Changelog](https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/CHANGELOG.md)
- [Contributing](https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/CONTRIBUTING.md)
- [Beta versions](https://github.com/mnaoumov/obsidian-backlink-full-path/releases): install the latest beta with [BRAT](https://community.obsidian.md/plugins/obsidian42-brat), by clicking [Install via BRAT](https://intradeus.github.io/http-protocol-redirector?r=obsidian://brat?plugin=https://github.com/mnaoumov/obsidian-backlink-full-path).

## See also

[My other Obsidian resources](https://mnaoumov.dev/obsidian/)

| Plugin | Features | How `Backlink Full Path` differs |
| --- | --- | --- |
| [`Backlinks Enhanced`](https://github.com/vaniwiki/obsidian-backlinks-enhanced) | Backlinks grouped by path-based categories | Same path-context goal; labels each row with its path instead of grouping rows |
| [`Context Titles`](https://community.obsidian.md/plugins/context-titles) | Folder context for duplicate names in the graph; only as many folders as make names unique | Same disambiguation goal; targets the Backlinks pane instead of the graph |
| [`Front Matter Title`](https://community.obsidian.md/plugins/obsidian-front-matter-title-plugin) | Titles from a note property in place of file names across the app, Backlinks included; title templates | Covers part of it: a property as the shown name; adds the folder path, roots, trimming and folder-note names |
| [`Hierarchical Backlinks`](https://community.obsidian.md/plugins/hierarchical-backlinks) | Separate backlink view; folder tree; a property as the display name; folder notes | Same path-context goal; keeps the core Backlinks pane and adds paths to its rows |
| [`Tab File Path`](https://community.obsidian.md/plugins/tab-file-path) | File paths in tabs | Same path-display goal; targets the Backlinks pane instead of tabs |
| [`Unique Tab Labels`](https://community.obsidian.md/plugins/unique-tab-labels) | Parent folders added to tab labels until they are unique | Same disambiguation goal; targets the Backlinks pane instead of tabs |

Last searched for similar plugins on 2026-11-27.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-backlink-full-path/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the `Backlink Full Path: Report a bug` command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in. `Backlink Full Path: Request a feature` opens the feature request form with the plugin version filled in, and `Backlink Full Path: Start a discussion` opens a new question in the repository's Discussions.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-backlink-full-path/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© [Michael Naumov](https://github.com/mnaoumov/)
