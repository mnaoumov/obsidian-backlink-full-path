/**
 * @file
 *
 * Records the README's hero film: a Backlinks pane of seven notes all named `Meeting`, then the same pane
 * with the plugin on, every row carrying its folder path, then the paths shown relative to a chosen folder
 * and trimmed to the folder that matters.
 *
 * It writes PNG frames and a manifest into `demo-films/full-paths/` through `startFilm()`, and
 * `npm run capture:films` then encodes them into `images/films/` with `encode-demo-films`. The frames are
 * ignored by git; the GIF, the MP4 and the poster are committed.
 *
 * **The film ends on the frame it began with**, so the GIF does not jump when it repeats: the last step
 * turns the plugin off again and shoots. `encode-demo-films --loop=fail` refuses the film otherwise.
 *
 * The staging (seven `Meeting` notes with fixed modification times, the pane sorted old-to-new) is the one
 * the store screenshots use, in `src/screenshots.desktop-capture.integration.test.ts`, so the film and the
 * screenshots show the same vault.
 *
 * Excluded from `npm run test:integration` by its file name, and routed by file to the
 * `capture-films:desktop` project in `scripts/vitest-config.ts`.
 */

import type { WorkspaceSidedock } from 'obsidian';

import { startFilm } from '@mnaoumov/obsidian-dev-toolkit/demo-films/film-recorder';
import { join } from 'node:path';
import process from 'node:process';
import {
  applyObsidianTheme,
  buildDemoVaultPopulate,
  captureObsidianScreenshot,
  evalInObsidian,
  readPngDimensions
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

/**
 * The slice of Obsidian's backlink pane this film drives.
 */
interface BacklinkPaneComponent {
  readonly backlinkDom: BacklinkResultDom;
  readonly setCollapseAll: (this: void, isCollapsed: boolean) => void;
  readonly setExtraContext: (this: void, hasExtraContext: boolean) => void;
  readonly setSortOrder: (this: void, sortOrder: string) => void;
}

/**
 * The backlink leaf's view, reduced to the component above.
 */
interface BacklinkPaneView {
  readonly backlink: BacklinkPaneComponent;
}

/**
 * The pane's linked-mentions result list, reduced to the lookup of files it currently lists.
 */
interface BacklinkResultDom {
  readonly resultDomLookup: Map<BacklinkResultFile, unknown>;
}

/**
 * A file keyed in the pane's result lookup, reduced to its path.
 */
interface BacklinkResultFile {
  readonly path: string;
}

/**
 * The settings component's editor entry point.
 */
interface SettingsEditableComponent {
  readonly editAndSave: (this: void, settingsEditor: (settings: Record<string, unknown>) => void) => Promise<void>;
}

/**
 * The plugin, reduced to the settings surface this film edits.
 */
interface SettingsEditablePlugin {
  readonly pluginSettingsComponent: SettingsEditableComponent;
}

const PLUGIN_ID = 'backlink-full-path';

/**
 * The README film shape: 1200x720 CSS pixels, shown at width 600.
 */
const WIDTH_IN_PIXELS = 1200;
const HEIGHT_IN_PIXELS = 720;

const FILMS_DIRECTORY = join(process.cwd(), 'demo-films');
const FILM_NAME = 'full-paths';
const DEMO_VAULT_PATH = join(process.cwd(), 'demo-vault');

/**
 * The note every `Meeting` links to: the one whose Backlinks pane is the demonstration.
 */
const SUBJECT_NOTE_PATH = 'Materials/01 Backlink full path/Shared topic.md';

/**
 * The folder the root-path frame nominates, so displayed paths drop this prefix.
 */
const SUBJECT_ROOT_PATH = 'Materials/01 Backlink full path';

/**
 * Extra `Meeting` notes staged for the film only, the same four the store screenshots stage.
 */
const STAGED_MEETING_FOLDERS = [
  'Projects/Gamma',
  'Projects/Delta',
  'Archive/2024',
  'Team/Weekly'
];

/**
 * The linked mentions the Backlinks pane lists: three from the demo vault plus the staged ones above.
 */
const BACKLINK_COUNT = 3 + STAGED_MEETING_FOLDERS.length;

/**
 * A render settle: a wait can say the state behind a frame has arrived, never that its pixels have.
 */
const SETTLE_DELAY_IN_MILLISECONDS = 1000;

/**
 * Under the transport's ~30s per-closure cap, so an overrun names the wait rather than the transport.
 */
const SETTLE_TIMEOUT_IN_MILLISECONDS = 12_000;

beforeAll(async () => {
  const vault = getTemporaryVault();

  // Only the `Materials/` fixtures: the demo vault's documentation notes also link to the subject note and
  // would flood the pane.
  const demoVaultFiles = buildDemoVaultPopulate({ demoVaultPath: DEMO_VAULT_PATH });
  const fixtures = Object.fromEntries(
    Object.entries(demoVaultFiles).filter(([path]) => path.startsWith('Materials/'))
  );

  vault.populate({ ...fixtures, ...buildStagedMeetingNotes() });
  await vault.syncToDevice();

  await applyObsidianTheme({ theme: 'dark', vaultPath: vaultPath() });

  await evalInObsidian({
    async callback({ app, backlinkCount, lib: { loadViewOfType, useVaultConfig, waitUntil }, settleDelayInMilliseconds, settleTimeoutInMilliseconds, subjectNotePath }) {
      const BACKLINKS_PANE_WIDTH_IN_PIXELS = 560;

      const backlinkPlugin = app.internalPlugins.getPluginById('backlink');
      await backlinkPlugin?.enable();

      await waitUntil({
        message: 'the subject note to appear in the vault',
        predicate: () => Boolean(app.vault.getFileByPath(subjectNotePath)),
        timeoutInMilliseconds: settleTimeoutInMilliseconds
      });

      const file = app.vault.getFileByPath(subjectNotePath);
      if (!file) {
        throw new Error(`The subject note is missing from the vault: ${subjectNotePath}`);
      }

      await app.workspace.getLeaf(false).openFile(file);
      app.commands.executeCommandById('backlink:open');

      await waitUntil({
        message: 'the Backlinks pane to list every Meeting note',
        predicate: () => document.querySelectorAll('.backlink-pane .tree-item-inner').length >= backlinkCount,
        timeoutInMilliseconds: settleTimeoutInMilliseconds
      });

      // Frame the film on the pane: the paths are the subject.
      app.workspace.leftSplit.collapse();
      (app.workspace.rightSplit as WorkspaceSidedock).setSize(BACKLINKS_PANE_WIDTH_IN_PIXELS);

      // The capture vault is thrown away after the run, so the override is never restored.
      await useVaultConfig({ values: { showInlineTitle: false } });
      app.updateInlineTitleDisplay();

      const backlinkView: unknown = await loadViewOfType(app, 'backlink');
      if (backlinkView) {
        (backlinkView as BacklinkPaneView).backlink.setExtraContext(false);
        (backlinkView as BacklinkPaneView).backlink.setCollapseAll(true);
      }

      await sleep(settleDelayInMilliseconds);
    },
    input: {
      backlinkCount: BACKLINK_COUNT,
      settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS,
      settleTimeoutInMilliseconds: SETTLE_TIMEOUT_IN_MILLISECONDS,
      subjectNotePath: SUBJECT_NOTE_PATH
    },
    vaultPath: vaultPath()
  });

  // Every row is a `Meeting.md`, so the default sort ties on all of them and keeps the order the async reads
  // complete in. Fixed modification times in path order, sorted old-to-new, give the same row order every run.
  await evalInObsidian({
    async callback({ app, backlinkCount, lib: { loadViewOfType, waitUntil }, settleDelayInMilliseconds, settleTimeoutInMilliseconds, subjectNotePath, subjectRootPath }) {
      // 2024-01-01T00:00:00Z, one minute apart.
      const BASE_MTIME = 1_704_067_200_000;
      const MTIME_STEP_IN_MILLISECONDS = 60_000;

      const fixtureFiles = app.vault.getMarkdownFiles()
        .filter((fixtureFile) => fixtureFile.path.startsWith(`${subjectRootPath}/`))
        .sort((a, b) => a.path.localeCompare(b.path));
      const expectedModifiedTimes = new Map<string, number>();
      for (const [index, fixtureFile] of fixtureFiles.entries()) {
        const mtime = BASE_MTIME + index * MTIME_STEP_IN_MILLISECONDS;
        expectedModifiedTimes.set(fixtureFile.path, mtime);
        await app.vault.modify(fixtureFile, await app.vault.read(fixtureFile), { mtime });
      }

      await waitUntil({
        message: 'every fixture note to carry its stamped mtime',
        predicate: () => fixtureFiles.every((fixtureFile) => fixtureFile.stat.mtime === expectedModifiedTimes.get(fixtureFile.path)),
        timeoutInMilliseconds: settleTimeoutInMilliseconds
      });

      const backlinkView: unknown = await loadViewOfType(app, 'backlink');
      const backlinks = (backlinkView as BacklinkPaneView).backlink;
      backlinks.setSortOrder('byModifiedTimeReverse');

      await waitUntil({
        message: 'the Backlinks pane to list every Meeting note again after the mtime stamp',
        predicate: () => {
          const linkingPaths = fixtureFiles
            .filter((fixtureFile) => app.metadataCache.resolvedLinks[fixtureFile.path]?.[subjectNotePath] !== undefined)
            .map((fixtureFile) => fixtureFile.path);
          const listedPaths = new Set([...backlinks.backlinkDom.resultDomLookup.keys()].map((file) => file.path));
          return linkingPaths.length === backlinkCount && linkingPaths.every((path) => listedPaths.has(path));
        },
        timeoutInMilliseconds: settleTimeoutInMilliseconds
      });

      await sleep(settleDelayInMilliseconds);
    },
    input: {
      backlinkCount: BACKLINK_COUNT,
      settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS,
      settleTimeoutInMilliseconds: SETTLE_TIMEOUT_IN_MILLISECONDS,
      subjectNotePath: SUBJECT_NOTE_PATH,
      subjectRootPath: SUBJECT_ROOT_PATH
    },
    vaultPath: vaultPath()
  });
});

describe('desktop demo film', () => {
  it('full-paths - seven notes named Meeting become seven paths', async () => {
    await setSettings({ pathDepth: 0, rootPaths: [], shouldDisplayParentPathOnSeparateLine: false, shouldReversePathParts: false });
    await setPluginEnabled(false);

    const film = await startFilm({ filmsFolder: FILMS_DIRECTORY, name: FILM_NAME, theme: 'dark' });

    await film.shot(await shoot(), { caption: 'Seven backlinks, all named Meeting: which is which?', hold: 2 });

    await setPluginEnabled(true);
    await film.shot(await shoot(), { caption: 'With Backlink Full Path, each one shows its folder', hold: 2 });

    await setSettings({ rootPaths: [SUBJECT_ROOT_PATH] });
    await film.shot(await shoot(), { caption: 'Show paths relative to a folder you choose', hold: 1.5 });

    await setSettings({ pathDepth: 2, rootPaths: [] });
    await film.shot(await shoot(), { caption: 'Or trim them to the folder that matters', hold: 1.5 });

    await setSettings({ pathDepth: 0 });
    await setPluginEnabled(false);
    await film.shot(await shoot(), { caption: 'Seven backlinks, all named Meeting: which is which?', hold: 0.5 });

    const manifest = await film.finish();
    expect(manifest.frames).toHaveLength(5);

    await setPluginEnabled(true);
  });
});

/**
 * Builds the staged `Meeting` notes described by {@link STAGED_MEETING_FOLDERS}, each linking to the subject
 * note with a relative Markdown link like the demo vault's own fixtures.
 *
 * @returns A populate map of vault-relative paths to note content.
 */
function buildStagedMeetingNotes(): Record<string, string> {
  const notes: Record<string, string> = {};

  for (const folder of STAGED_MEETING_FOLDERS) {
    const depth = folder.split('/').length;
    const upwards = '../'.repeat(depth);
    notes[`${SUBJECT_ROOT_PATH}/${folder}/Meeting.md`] = `# Meeting\n\nNotes from the ${folder} meeting. Related to `
      + `[Shared topic](<${upwards}Shared topic.md>).\n`;
  }

  return notes;
}

/**
 * Enables or disables the plugin, and waits for the re-opened Backlinks pane to list every note again.
 *
 * @param isEnabled - Whether the plugin should be on.
 */
async function setPluginEnabled(isEnabled: boolean): Promise<void> {
  await evalInObsidian({
    async callback({ app, backlinkCount, isEnabled: shouldEnable, lib: { waitUntil }, pluginId, settleDelayInMilliseconds, settleTimeoutInMilliseconds }) {
      if (shouldEnable) {
        await app.plugins.enablePlugin(pluginId);
      } else {
        await app.plugins.disablePlugin(pluginId);
      }

      // Toggling the plugin closes the pane, so it has to be re-opened.
      app.commands.executeCommandById('backlink:open');

      await waitUntil({
        message: 'the re-opened Backlinks pane to list every Meeting note',
        predicate: () => document.querySelectorAll('.backlink-pane .tree-item-inner').length >= backlinkCount,
        timeoutInMilliseconds: settleTimeoutInMilliseconds
      });

      await sleep(settleDelayInMilliseconds);
    },
    input: {
      backlinkCount: BACKLINK_COUNT,
      isEnabled,
      pluginId: PLUGIN_ID,
      settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS,
      settleTimeoutInMilliseconds: SETTLE_TIMEOUT_IN_MILLISECONDS
    },
    vaultPath: vaultPath()
  });
}

/**
 * Applies plugin settings and waits for the Backlinks pane to re-render.
 *
 * @param settings - The setting values to apply.
 */
async function setSettings(settings: Record<string, boolean | number | string[]>): Promise<void> {
  await evalInObsidian({
    async callback({ app, pluginId, settings: values, settleDelayInMilliseconds }) {
      const plugin: unknown = app.plugins.getPlugin(pluginId);
      if (!plugin) {
        throw new Error(`Plugin ${pluginId} is not loaded.`);
      }

      await (plugin as SettingsEditablePlugin).pluginSettingsComponent.editAndSave((current) => {
        Object.assign(current, values);
      });

      // `saveSettings` triggers the pane refresh; give it time to land.
      await sleep(settleDelayInMilliseconds);
    },
    input: { pluginId: PLUGIN_ID, settings, settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS },
    vaultPath: vaultPath()
  });
}

async function shoot(): Promise<Uint8Array> {
  const bytes = await captureObsidianScreenshot({
    heightInPixels: HEIGHT_IN_PIXELS,
    vaultPath: vaultPath(),
    widthInPixels: WIDTH_IN_PIXELS
  });

  expect(readPngDimensions(bytes)).toStrictEqual({
    heightInPixels: HEIGHT_IN_PIXELS,
    widthInPixels: WIDTH_IN_PIXELS
  });

  return bytes;
}

function vaultPath(): string {
  return getTemporaryVault().path;
}
