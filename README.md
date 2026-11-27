# Backlink Full Path

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-backlink-full-path)](https://github.com/mnaoumov/obsidian-backlink-full-path/releases) [![Obsidian downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%27backlink-full-path%27%5D.downloads&label=Obsidian%20downloads)](https://community.obsidian.md/plugins/backlink-full-path) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-backlink-full-path?label=Obsidian)](https://github.com/mnaoumov/obsidian-backlink-full-path/blob/main/manifest.json) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-backlink-full-path)

[Obsidian](https://obsidian.md/)'s Backlinks pane lists each backlink by note name alone. If you keep a `Meeting` note in three different project folders — which is the natural way to organize them — the pane shows three identical rows and no way to tell which is which without opening each one.

This plugin shows each backlink's **full path** instead, so the list identifies its notes.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-1.png"><img src="images/screenshots/screenshot-desktop-1.png" alt="Every backlink shows its full folder path" width="600"></a>

<details>
<summary>More screenshots</summary>

<div>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-2.png"><img src="images/screenshots/screenshot-desktop-2.png" alt="Without the plugin: seven notes, all named Meeting" width="600"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-3.png"><img src="images/screenshots/screenshot-desktop-3.png" alt="Show paths relative to a folder you choose" width="600"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-4.png"><img src="images/screenshots/screenshot-desktop-4.png" alt="Trim long paths to the folder that matters" width="600"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-desktop-5.png"><img src="images/screenshots/screenshot-desktop-5.png" alt="Or read the path outwards, file name first" width="600"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-mobile-1.png"><img src="images/screenshots/screenshot-mobile-1.png" alt="Every backlink shows its full folder path" width="270"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-mobile-2.png"><img src="images/screenshots/screenshot-mobile-2.png" alt="Without the plugin: seven notes, all named Meeting" width="270"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-mobile-3.png"><img src="images/screenshots/screenshot-mobile-3.png" alt="Show paths relative to a folder you choose" width="270"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-mobile-4.png"><img src="images/screenshots/screenshot-mobile-4.png" alt="Trim long paths to the folder that matters" width="270"></a>
<a href="https://github.com/mnaoumov/obsidian-backlink-full-path/blob/HEAD/images/screenshots/screenshot-mobile-5.png"><img src="images/screenshots/screenshot-mobile-5.png" alt="Or read the path outwards, file name first" width="270"></a>
</div>

</details>

<!-- markdownlint-enable MD033 -->

## Demo vault

**The documentation is a demo vault.** Every feature has a note that explains what it does and why you would want it, with three same-named notes already in place so the ambiguity is in front of you.

**[Start reading here](<./demo-vault/00 Start.md>)** — it is plain markdown, so it works on `GitHub` with nothing installed.

A copy of the vault ships with every release. You can access it via any of the following:

1. Running the **`Backlink Full Path`: Open demo vault** command, on desktop. The command is not available on mobile, so use the next option there.
2. Downloading `backlink-full-path-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-backlink-full-path/releases). It unzips into a single `backlink-full-path-demo-vault-<version>` folder.
3. Browsing its source in [`demo-vault/`](./demo-vault/README.md) in this repository.

## What it does

- **Full paths in the Backlinks pane**, so notes sharing a name are distinguishable — shown side by side with Obsidian's default. [01 Backlink full path](<./demo-vault/01 Backlink full path.md>)
- **Shortest unique path**, an opt-in mode that adds parent folders only where backlink names collide, one at a time until they differ. [02 Settings](<./demo-vault/02 Settings.md>)
- **Every setting**, by the key it is stored under. [02 Settings](<./demo-vault/02 Settings.md>)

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

## Installation

The plugin is available in [the official Community Plugins repository](https://community.obsidian.md/plugins/backlink-full-path).

### Beta versions

To install the latest beta release of this plugin (regardless if it is available in [the official Community Plugins repository](https://community.obsidian.md) or not), follow these steps:

1. Ensure you have the [BRAT plugin](https://community.obsidian.md/plugins/obsidian42-brat) installed and enabled.
2. Click [Install via BRAT](https://intradeus.github.io/http-protocol-redirector?r=obsidian://brat?plugin=https://github.com/mnaoumov/obsidian-backlink-full-path).
3. An Obsidian pop-up window should appear. In the window, click the `Add plugin` button once and wait a few seconds for the plugin to install.

## Debugging

By default, debug messages for this plugin (id: `backlink-full-path`) are hidden.

If you need to enable them refer to the [documentation](https://mnaoumov.dev/obsidian-lib/guides/debugging/).

## Changelog

All notable changes to this project will be documented in the [CHANGELOG](./CHANGELOG.md).

## Contributing

Contributions are welcome — see [CONTRIBUTING](./CONTRIBUTING.md) to get set up.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-backlink-full-path/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the **`Backlink Full Path`: Report a bug** command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-backlink-full-path/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© [Michael Naumov](https://github.com/mnaoumov/)
