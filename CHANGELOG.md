# CHANGELOG

## 1.13.0

This release has 1 new feature, 2 fixes and 1 documentation change. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **commands:** add `Request a feature` and `Start a discussion`

### Fixed

- **settings:** never save the defaults over settings that could not be read
- **notices:** keep plugin notices until read, close update notice on any button

### Documentation

- **changelog:** link issue references

## 1.12.0

This release has 1 new feature, 1 fix and 2 documentation changes. 8 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- **settings:** link the update notice straight to the repository changelog

### Fixed

- **manifest:** give manifest.json the README's one-line description

### Documentation

- rewrite the README to the four-audience skeleton
- build the documentation site and record the hero film

## 1.11.0

This release has 1 new feature, 1 fix and 7 documentation changes. 5 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- shortest unique path for backlink names

### Fixed

- **deps:** float @mnaoumov/typescript-dev-toolkit to ^11.1.2

### Documentation

- write command names as one code span, never bold
- **readme:** add the missing comma to the Debugging section
- write command names as one code span
- **readme:** refresh the See also comparison of similar plugins
- say the Open demo vault command is desktop-only
- **readme:** use the plugin badge line with Obsidian downloads and minimum version
- **changelog:** describe the 1.0.0 release for readers

## 1.10.0

This release has 1 new feature and 2 documentation changes. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### New

- \[FR\] Custom "highlight" e.g. just bold (#9): the new `Enlarge highlighted file name` setting (on by default) controls the larger font; turned off, the highlighted file name is bold only and takes no extra vertical space

### Documentation

- **demo-vault:** demonstrate the Enlarge highlighted file name setting
- **changelog:** regroup the published release notes for readers

## 1.9.0

This release has 1 new feature and 2 documentation changes. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- label folder-note backlinks by a title property or their folder name

### Documentation

- make issue attachments optional and strongly encouraged
- link to the Obsidian resources page

## 1.8.0

This release has 1 new feature and 4 documentation changes. 7 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- add a Report a bug command

### Documentation

- **readme:** point bug reports at the Report a bug command
- add issue-filing instructions for AI agents
- **readme:** combine related resources and plugin comparisons
- add a Similar plugins section to the README

## 1.7.8

This release has 3 documentation changes. 5 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- shorten the debugging section
- **readme:** lead the Debugging section with `Advanced Debug Mode`
- mark plugin names as code

## 1.7.7

This release has 1 documentation change. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- mark plugin names as code in docs, demo vault and comments

## 1.7.6

This release has 7 fixes and 5 documentation changes. 22 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **backlinks:** merge keeping the full-path caption out of Search and query blocks
- **backlinks:** merge patching the pane when it opens after load
- **backlinks:** merge installing the pane patch once per session
- **test:** merge the headless demo-vault toolkit install
- **deps:** restore the lockfile's missing resolved and integrity fields
- **deps:** float devalue to 5.9.4, clearing GHSA-9rgm-9g3h-6x36
- **build:** wire build:compile to buildCompile and drop the duplicate leaf script

### Documentation

- replace the private rule-id citations with what they assert
- name the library and the sibling plugins so a reader can resolve them
- replace the private tracker references with what they pointed at
- say where the debug command is run
- name the unversioned demo-vault asset and the folder it unzips into

## 1.7.5

This release has 1 fix and 1 documentation change. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **deps:** move to `obsidian-integration-testing` 11 and drop the brace-expansion override

### Documentation

- point plugin-directory links at community.obsidian.md

## 1.7.4

This release has 4 new features, 1 fix and 5 documentation changes. 6 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### New

- caption every screenshot, and restore the before-shot
- shoot mobile natively at 900x1600 and drop the before-shot
- complete the mobile store screenshots
- add the store screenshot capture suites

### Fixed

- override deepmerge-ts to clear GHSA-ggr8-5vv4-36mx

### Documentation

- **demo-vault:** unwrap the notes so Obsidian stops rendering a break per line
- **readme:** render the same in Obsidian's plugin page as on `GitHub`
- **demo-vault:** give the demo vault its code buttons
- show the screenshots in the README
- correct why the settings-tab shot is impossible

## 1.7.3

This release has 1 new feature and 1 documentation change.

### New

- **demo-vault:** migrate to `obsidian-dev-utils` 93.3.1 and adopt the authoring convention

### Documentation

- make the demo vault the documentation, in the standard layout

## 1.7.2

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.7.1

This release has maintenance changes only. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.7.0

This release has 1 documentation change. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- fix the demo vault download instructions

## 1.6.12

This release has maintenance changes only. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.6.11

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.6.10

This release has 1 fix. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Fixed

- **demo-vault:** export invoke() from startup script; add Invocables folder

## 1.6.9

This release has 7 documentation changes. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Documentation

- standardize demo-vault README
- drop per-plugin demo-vault setup notes (bootstrap covered by the `obsidian-dev-utils` harness)
- unnumber demo-vault setup notes
- **demo-vault:** number `Backlink Full Path` demo vault example notes
- **demo-vault:** create the `Backlink Full Path` demo vault
- update
- migrate to AGENTS.md

## 1.6.8

This release has maintenance changes only. 6 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.6.7

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.6.6

This release has maintenance changes only. 2 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.6.5

This release has 1 documentation change. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Documentation

- remove resolved file-protocol

## 1.6.4

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.6.3

This release has 1 breaking change, 1 fix and 1 documentation change. 15 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

### Breaking changes

- migrate to `obsidian-dev-utils` v2 component architecture

### Fixed

- remove unnecessary PluginSettingsTabBase cast after TS 6 upgrade

### Documentation

- fix

## 1.6.2

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.6.1

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.6.0

This release has 1 new feature. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### New

- add root paths re #7

## 1.5.19

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.5.18

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.5.17

This release has maintenance changes only. 3 maintenance commits (tests, build, CI, refactoring, dependencies) are not listed.

## 1.5.16

This release has 1 fix. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

### Fixed

- build

## 1.5.15

This release has maintenance changes only. 1 maintenance commit (tests, build, CI, refactoring, dependencies) is not listed.

## 1.5.14

- Minor changes

## 1.5.13

- Minor changes

## 1.5.12

- Minor changes

## 1.5.11

- Minor changes

## 1.5.10

- Minor changes

## 1.5.9

- Minor changes

## 1.5.8

- Minor changes

## 1.5.7

- Minor changes

## 1.5.6

- Minor changes

## 1.5.5

- Minor changes

## 1.5.4

- Minor changes

## 1.5.3

- Minor changes

## 1.5.2

- Minor changes

## 1.5.1

- Minor changes

## 1.5.0

- Refactor to shadow-root.
- This keeps `textContent` value used by [Supercharged Links](https://github.com/mdelobelle/obsidian_supercharged_links) ([#5](https://github.com/mnaoumov/obsidian-backlink-full-path/issues/5))

## 1.4.0

This release has 1 other change.

### Other changes

- shouldDisplayParentPathOnSeparateLine

## 1.3.4

- Minor changes

## 1.3.3

- Minor changes

## 1.3.2

- Minor changes

## 1.3.1

This release has 1 other change.

### Other changes

- New template

## 1.3.0

This release has 1 other change.

### Other changes

- Add tooltip

## 1.2.0

This release has 1 other change.

### Other changes

- Settings to change title

## 1.1.0

- Add setting: Path depth
- Add setting: Should include extension

## 1.0.1

This release has 1 other change.

### Other changes

- Remove escaping

## 1.0.0

The first release.

### New

- The Backlinks pane shows each backlink's full path instead of the note name alone, so notes that share a name are told apart
- The pane refreshes when the plugin is turned on or off, so the full paths appear and disappear without reopening it
