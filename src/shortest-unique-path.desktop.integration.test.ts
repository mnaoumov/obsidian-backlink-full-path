import type { BacklinkView } from '@obsidian-typings/obsidian-public-latest';

import { evalInObsidian } from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  describe,
  expect,
  it
} from 'vitest';

/*
 * Guards the shortest unique path in a real Obsidian: the backlinks pane adds its rows one `addResult` call at a time,
 * so only a pass over the finished list can tell which names collide. Two `Meeting` notes get one parent folder each,
 * and the unique `Topic` note keeps its name alone.
 */

const PLUGIN_ID = 'backlink-full-path';
const FOLDER_PATH = 'shortest-unique-path';
const TARGET_PATH = `${FOLDER_PATH}/target.md`;
const SOURCE_PATHS = [
  `${FOLDER_PATH}/projects/alpha/Meeting.md`,
  `${FOLDER_PATH}/projects/beta/Meeting.md`,
  `${FOLDER_PATH}/notes/deep/Topic.md`
];
const SETTLE_IN_MS = 3000;
const SCENARIO_TIMEOUT_IN_MS = 120_000;

interface Label {
  readonly fileName: string;
  readonly parentPath: string;
  readonly path: string;
}

interface SettingsEditableComponent {
  readonly editAndSave: (this: void, settingsEditor: (settings: Record<string, unknown>) => void) => Promise<void>;
}

interface SettingsEditablePlugin {
  readonly pluginSettingsComponent: SettingsEditableComponent;
}

interface SettingsPatch {
  readonly shouldShowEllipsisForSkippedPathParts: boolean;
  readonly shouldShowPathForDuplicatesOnly: boolean;
  readonly shouldUseShortestUniquePath: boolean;
}

async function readLabels(patch: SettingsPatch): Promise<readonly Label[]> {
  return await evalInObsidian({
    async callback({
      app,
      PATCH: settingsPatch,
      PLUGIN_ID: pluginId,
      SETTLE_IN_MS: settleInMs,
      SOURCE_PATHS: sourcePaths,
      TARGET_PATH: targetPath
    }): Promise<readonly Label[]> {
      for (const path of [...sourcePaths, targetPath]) {
        const folderPath = path.split('/').slice(0, -1).join('/');
        if (!app.vault.getFolderByPath(folderPath)) {
          await app.vault.createFolder(folderPath);
        }
      }
      const targetFile = app.vault.getFileByPath(targetPath) ?? await app.vault.create(targetPath, '');
      for (const path of sourcePaths) {
        if (!app.vault.getFileByPath(path)) {
          await app.vault.create(path, `[[${targetPath}]]\n`);
        }
      }

      const loadedPlugin: unknown = app.plugins.getPlugin(pluginId);
      if (!loadedPlugin) {
        throw new Error(`Plugin ${pluginId} is not loaded.`);
      }
      const plugin = loadedPlugin as SettingsEditablePlugin;
      await plugin.pluginSettingsComponent.editAndSave((settings) => {
        Object.assign(settings, settingsPatch);
      });

      await app.workspace.getLeaf(false).openFile(targetFile);
      if (app.workspace.getLeavesOfType('backlink').length === 0) {
        await app.workspace.getRightLeaf(false)?.setViewState({ active: true, type: 'backlink' });
      }
      await sleep(settleInMs);

      const backlinkLeaf = app.workspace.getLeavesOfType('backlink')[0];
      if (!backlinkLeaf) {
        throw new Error('The backlinks pane did not open.');
      }
      await backlinkLeaf.loadIfDeferred();
      const items = [...(backlinkLeaf.view as BacklinkView).backlink.backlinkDom.resultDomLookup.values()];
      const labels = items.map((item) => {
        const container = item.el.querySelector('.backlink-full-path');
        const shadowRoot = container?.shadowRoot;
        return {
          fileName: shadowRoot?.querySelector('[part="file-name"]')?.textContent ?? '',
          parentPath: shadowRoot?.querySelector('[part="parent-path"]')?.textContent ?? '',
          path: container?.querySelector('.full-path')?.textContent ?? ''
        };
      });

      await plugin.pluginSettingsComponent.editAndSave((settings) => {
        Object.assign(settings, {
          shouldShowEllipsisForSkippedPathParts: true,
          shouldShowPathForDuplicatesOnly: false,
          shouldUseShortestUniquePath: false
        });
      });

      return labels.sort((a, b) => a.path.localeCompare(b.path));
    },
    input: {
      PATCH: patch,
      PLUGIN_ID,
      SETTLE_IN_MS,
      SOURCE_PATHS,
      TARGET_PATH
    },
    vaultPath: getTemporaryVault().path
  });
}

describe('shortest unique path', () => {
  it('shows the full path by default', async () => {
    const labels = await readLabels({
      shouldShowEllipsisForSkippedPathParts: false,
      shouldShowPathForDuplicatesOnly: false,
      shouldUseShortestUniquePath: false
    });

    expect(labels.map((label) => label.parentPath)).toEqual([
      `${FOLDER_PATH}/notes/deep/`,
      `${FOLDER_PATH}/projects/alpha/`,
      `${FOLDER_PATH}/projects/beta/`
    ]);
  }, SCENARIO_TIMEOUT_IN_MS);

  it('adds parent folders only where names collide', async () => {
    const labels = await readLabels({
      shouldShowEllipsisForSkippedPathParts: false,
      shouldShowPathForDuplicatesOnly: false,
      shouldUseShortestUniquePath: true
    });

    expect(labels.map(({ fileName, parentPath }) => ({ fileName, parentPath }))).toEqual([
      { fileName: 'Topic.md', parentPath: '' },
      { fileName: 'Meeting.md', parentPath: 'alpha/' },
      { fileName: 'Meeting.md', parentPath: 'beta/' }
    ]);
  }, SCENARIO_TIMEOUT_IN_MS);

  it('leaves a unique name bare in the duplicates-only mode', async () => {
    const labels = await readLabels({
      shouldShowEllipsisForSkippedPathParts: true,
      shouldShowPathForDuplicatesOnly: true,
      shouldUseShortestUniquePath: true
    });

    expect(labels.map(({ fileName, parentPath }) => ({ fileName, parentPath }))).toEqual([
      { fileName: 'Topic.md', parentPath: '' },
      { fileName: 'Meeting.md', parentPath: '.../alpha/' },
      { fileName: 'Meeting.md', parentPath: '.../beta/' }
    ]);
  }, SCENARIO_TIMEOUT_IN_MS);
});
