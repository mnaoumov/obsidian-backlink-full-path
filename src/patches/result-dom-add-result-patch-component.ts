import type {
  ResultDom,
  ResultDomItem
} from '@obsidian-typings/obsidian-public-latest';
import type { App } from 'obsidian';

import { MonkeyAroundComponent } from '@mnaoumov/obsidian-lib/components/monkey-around-component';
import { getPrototypeOf } from '@mnaoumov/typescript-lib/object-utils';
import {
  setTooltip,
  TFile
} from 'obsidian';

import type {
  BacklinkTitleParts,
  ShownParentPathPartCount
} from '../backlink-title.ts';
import type { PluginSettingsComponent } from '../plugin-settings-component.ts';

import {
  computeShortestUniqueParentPathPartCounts,
  getFixedParentPathPartCount,
  getShownParentPathParts
} from '../backlink-title.ts';

/*
 * `ResultDom` is one class shared by every file result list: the backlinks component's linked and unlinked mentions,
 * core Search, embedded `query` blocks and the outgoing-links pane's unlinked mentions. The patch sits on its prototype,
 * so it has to pick the backlinks lists out itself. Obsidian's `BacklinkComponent` creates both of its lists as direct
 * children of its own `.backlink-pane`, in the pane and in the document alike, and nothing else uses that class.
 */
const BACKLINK_PANE_CLASS = 'backlink-pane';
const LEFTWARDS_ARROW = '\u{2190}';
// Joins the parent path parts when their order is reversed.
const REVERSED_PATH_SEPARATOR = ` ${LEFTWARDS_ARROW} `;

interface ResultDomAddResultPatchComponentConstructorParams {
  readonly app: App;
  readonly pluginSettingsComponent: PluginSettingsComponent;
  readonly resultDom: ResultDom;
}

interface ResultDomAddResultPatchComponentRenderTitleParams {
  readonly file: TFile;
  readonly resultDomItem: ResultDomItem;
  readonly shownParentPathPartCount: ShownParentPathPartCount;
  readonly titleParts: BacklinkTitleParts;
}

export class ResultDomAddResultPatchComponent extends MonkeyAroundComponent {
  private readonly app: App;
  private readonly pluginSettingsComponent: PluginSettingsComponent;
  private readonly renderedLabelKeys = new WeakMap<ResultDomItem, string>();
  private readonly resultDom: ResultDom;
  private readonly resultDomsPendingRelabel = new Set<ResultDom>();

  public constructor(params: ResultDomAddResultPatchComponentConstructorParams) {
    super();
    this.app = params.app;
    this.resultDom = params.resultDom;
    this.pluginSettingsComponent = params.pluginSettingsComponent;
  }

  public override onload(): void {
    this.registerMethodPatch({
      $object: getPrototypeOf(this.resultDom),
      methodName: 'addResult',
      patchHandler: ({
        fallback,
        originalArguments: [file],
        originalThis
      }) => {
        const resultDomItem = fallback();
        if (!isBacklinkResultDom(originalThis)) {
          return resultDomItem;
        }
        const titleParts = this.getTitleParts(file);
        this.renderTitle({
          file,
          resultDomItem,
          shownParentPathPartCount: getFixedParentPathPartCount(titleParts.parentPathParts.length, this.pluginSettingsComponent.settings),
          titleParts
        });
        this.scheduleRelabel(originalThis);
        return resultDomItem;
      }
    });

    /*
     * A removed row can make another row's name unique again, so the shortest unique path is recomputed then too.
     */
    this.registerMethodPatch({
      $object: getPrototypeOf(this.resultDom),
      methodName: 'removeResult',
      patchHandler: ({
        fallback,
        originalThis
      }) => {
        const result = fallback();
        if (isBacklinkResultDom(originalThis)) {
          this.scheduleRelabel(originalThis);
        }
        return result;
      }
    });
  }

  private getTitle(file: TFile): null | string {
    const titlePropertyName = this.pluginSettingsComponent.settings.titlePropertyName;
    if (!titlePropertyName) {
      return null;
    }

    const value: unknown = this.app.metadataCache.getFileCache(file)?.frontmatter?.[titlePropertyName];
    const title: unknown = Array.isArray(value) ? value[0] : value;
    if (typeof title !== 'string') {
      return null;
    }

    const trimmedTitle = title.trim();
    return trimmedTitle || null;
  }

  private getTitleParts(file: TFile): BacklinkTitleParts {
    let fileNamePart = this.pluginSettingsComponent.settings.shouldIncludeExtension ? file.name : file.basename;

    let parentPathParts = file.path.split('/').slice(0, -1);

    /*
     * In a folder-note vault every note is named `index` (or `README`), so the file name says nothing. The title
     * property, when the note has one, names it best; otherwise the note's own folder does, and that folder then
     * leaves the parent path so it is not shown twice.
     */
    const title = this.getTitle(file);
    if (title !== null) {
      fileNamePart = title;
    } else if (this.pluginSettingsComponent.settings.folderNoteFileNames.includes(file.basename)) {
      const folderName = parentPathParts.at(-1);
      if (folderName !== undefined) {
        fileNamePart = folderName;
        parentPathParts = parentPathParts.slice(0, -1);
      }
    }

    for (let length = parentPathParts.length; length >= 1; length--) {
      const rootPath = parentPathParts.slice(0, length).join('/');
      if (this.pluginSettingsComponent.settings.rootPaths.includes(rootPath)) {
        parentPathParts = parentPathParts.slice(length);
        break;
      }
    }

    return { fileNamePart, parentPathParts };
  }

  /*
   * Every row of a list must be known before any label can be called unique, and Obsidian adds a list's rows one
   * `addResult` call at a time. So the list is relabelled once, after the calls of the current task, rather than after
   * each one, which would be quadratic in the rows.
   */
  private relabel(resultDom: ResultDom): void {
    this.resultDomsPendingRelabel.delete(resultDom);
    if (!this.pluginSettingsComponent.settings.shouldUseShortestUniquePath) {
      return;
    }

    const entries = Array.from(resultDom.resultDomLookup, ([file, resultDomItem]) => ({
      file,
      resultDomItem,
      titleParts: this.getTitleParts(file)
    }));
    const shortestUniquePathEntries = computeShortestUniqueParentPathPartCounts(
      entries,
      (entry) => entry.titleParts,
      this.pluginSettingsComponent.settings
    );

    for (const { item, shownParentPathPartCount } of shortestUniquePathEntries) {
      this.renderTitle({ ...item, shownParentPathPartCount });
    }
  }

  private renderTitle(params: ResultDomAddResultPatchComponentRenderTitleParams): void {
    const { file, resultDomItem, shownParentPathPartCount, titleParts } = params;
    const fileNameCaptionEl = resultDomItem.el.querySelector('.tree-item-inner');
    if (!fileNameCaptionEl) {
      return;
    }

    const settings = this.pluginSettingsComponent.settings;
    const parentPathParts = getShownParentPathParts(titleParts.parentPathParts, shownParentPathPartCount, settings);

    // The relabel pass revisits every row, and most keep their label, so a row whose label is unchanged is left alone.
    const labelKey = [file.path, titleParts.fileNamePart, ...parentPathParts].join('\0');
    if (this.renderedLabelKeys.get(resultDomItem) === labelKey && fileNameCaptionEl.firstElementChild?.classList.contains('backlink-full-path')) {
      return;
    }
    this.renderedLabelKeys.set(resultDomItem, labelKey);

    if (settings.shouldReversePathParts) {
      parentPathParts.reverse();
    }

    const pathSeparator = settings.shouldReversePathParts ? REVERSED_PATH_SEPARATOR : '/';
    const parentString = parentPathParts.join(pathSeparator);

    const container = createDiv({
      cls: ['backlink-full-path', 'backlink-control']
    });
    container.dataset['shouldHighlightFileName'] = settings.shouldHighlightFileName.toString();
    container.dataset['shouldEnlargeHighlightedFileName'] = settings.shouldEnlargeHighlightedFileName.toString();
    container.dataset['shouldDisplayParentPathOnSeparateLine'] = settings.shouldDisplayParentPathOnSeparateLine.toString();
    container.createSpan({
      cls: 'full-path',
      text: file.path
    });
    const shadowRoot = container.attachShadow({ mode: 'open' });
    setTooltip(container, file.path);
    shadowRoot.createSpan({
      attr: {
        part: 'file-name'
      },
      text: titleParts.fileNamePart
    });

    if (parentString) {
      let text = parentString;
      if (!settings.shouldDisplayParentPathOnSeparateLine) {
        text = settings.shouldReversePathParts ? pathSeparator + text : text + pathSeparator;
      }
      shadowRoot.createSpan({
        attr: {
          part: 'parent-path'
        },
        prepend: !settings.shouldReversePathParts && !settings.shouldDisplayParentPathOnSeparateLine,
        text
      });
    }

    fileNameCaptionEl.empty();
    fileNameCaptionEl.append(container);
  }

  private scheduleRelabel(resultDom: ResultDom): void {
    if (!this.pluginSettingsComponent.settings.shouldUseShortestUniquePath || this.resultDomsPendingRelabel.has(resultDom)) {
      return;
    }
    this.resultDomsPendingRelabel.add(resultDom);
    queueMicrotask(() => {
      this.relabel(resultDom);
    });
  }
}

function isBacklinkResultDom(resultDom: ResultDom): boolean {
  return resultDom.el.parentElement?.classList.contains(BACKLINK_PANE_CLASS) ?? false;
}
