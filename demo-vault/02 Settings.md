# Settings

Open **Settings -> Community plugins -> `Backlink Full Path`** to configure the pane. Each option below lists the setting key stored in the plugin's `data.json`.

## Which path to show

- `pathDepth`
  - how many parent folders to include (0 shows the whole path).
- `rootPaths`
  - folders to treat as roots; paths under them are shown relative to the root.
- `shouldReversePathParts`
  - render the path from the file outwards instead of from the root inwards.
- `shouldUseShortestUniquePath`
  - add parent folders only where backlink names collide: each backlink starts at `pathDepth` (`0` or `1` - the name alone) and backlinks whose names still collide get one more folder at a time until they differ. Folders above a root are never added.
- `shouldShowPathForDuplicatesOnly`
  - with the shortest unique path on, a backlink whose name is unique shows the name alone, with no ellipsis, whatever `pathDepth` says.
- `shouldShowEllipsisForSkippedPathParts`
  - show an ellipsis where parts were trimmed by `pathDepth` or by the shortest unique path.

## Which name to show

- `titlePropertyName`
  - a note property (such as `title`) whose value replaces the file name; notes without it keep their file name. Empty turns it off.
- `folderNoteFileNames`
  - file names of folder notes (such as `index` or `README`). In a folder-note vault every backlink would otherwise read `index`; a listed note is shown by its folder's name instead, and that folder leaves the parent path. The title property wins when a note has one.

## How it looks

- `shouldHighlightFileName`
  - visually emphasize the file name within the full path.
- `shouldEnlargeHighlightedFileName`
  - show the highlighted file name in a larger font; turned off, it is bold only and takes no extra vertical space.
- `shouldIncludeExtension`
  - keep the `.md` (or other) extension in the shown name.
- `shouldDisplayParentPathOnSeparateLine`
  - put the folder path on its own line above the file name.

Change any of these and watch the Backlinks pane of [Shared topic](<./Materials/01 Backlink full path/Shared topic.md>) update live.

## Try them without leaving this note

Put the pane on screen first, then press the buttons and watch it re-render. Every one of them applies live:

```codescript-toolkit-button
---
caption: Open "Shared topic" and show its Backlinks pane
---
await require('/demoSetup.ts').showBacklinks(app);
```

```codescript-toolkit-button
---
caption: Show only the immediate parent folder (pathDepth 1)
---
await require('/demoSetup.ts').changeSettings(app, { pathDepth: 1 });
```

Manual equivalent: set **Path depth** to `1`.

```codescript-toolkit-button
---
caption: Treat `Materials/01 Backlink full path` as a root
---
await require('/demoSetup.ts').changeSettings(app, { pathDepth: 0, rootPaths: ['Materials/01 Backlink full path'] });
```

Manual equivalent: add that folder to **Root paths** (and set **Path depth** back to `0`).

```codescript-toolkit-button
---
caption: Add folders only where names collide (shortest unique path)
---
await require('/demoSetup.ts').changeSettings(app, { pathDepth: 0, rootPaths: [], shouldShowEllipsisForSkippedPathParts: false, shouldUseShortestUniquePath: true });
```

The three `Meeting` notes become `Notes/Meeting.md`, `Alpha/Meeting.md` and `Beta/Meeting.md`: one folder each is enough to tell them apart, and `Projects` is left out.

Manual equivalent: turn on **Shortest unique path**, turn off **Show ellipsis for skipped path parts**, and set **Path depth** to `0`.

```codescript-toolkit-button
---
caption: Path on its own line, no extension
---
await require('/demoSetup.ts').changeSettings(app, { shouldDisplayParentPathOnSeparateLine: true, shouldIncludeExtension: false });
```

Manual equivalent: turn on **Should display parent path on separate line** and turn off **Should include extension**.

```codescript-toolkit-button
---
caption: Read the path from the file outwards
---
await require('/demoSetup.ts').changeSettings(app, { shouldReversePathParts: true });
```

Manual equivalent: turn on **Should reverse path parts**.

```codescript-toolkit-button
---
caption: Highlight the file name in bold only, at its normal size
---
await require('/demoSetup.ts').changeSettings(app, { shouldEnlargeHighlightedFileName: false });
```

Manual equivalent: turn off **Enlarge highlighted file name**.

```codescript-toolkit-button
---
caption: Restore every default
---
await require('/demoSetup.ts').restoreDefaults(app);
```

Manual equivalent: set each option back to the value listed above.
