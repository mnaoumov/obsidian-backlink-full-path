import type { PluginSettings } from './plugin-settings.ts';

/**
 * What a backlink row can show: the name, and the parent folders left after the root paths are stripped, outermost first.
 */
export interface BacklinkTitleParts {
  readonly fileNamePart: string;
  readonly parentPathParts: readonly string[];
}

/**
 * The settings the label depth depends on.
 */
export type BacklinkTitleSettings = Readonly<Pick<PluginSettings, 'pathDepth' | 'shouldShowEllipsisForSkippedPathParts' | 'shouldShowPathForDuplicatesOnly'>>;

/**
 * How many of a row's parent folders to show, counted from the innermost one.
 */
export interface ShownParentPathPartCount {
  /**
   * Whether the row is shown by its name alone, with no ellipsis, because the duplicates-only switch found its name unique.
   */
  readonly isBare: boolean;
  readonly shownCount: number;
}

const KEY_SEPARATOR = '\0';

/**
 * A row of the list together with what the shortest unique path decided for it.
 */
export interface ShortestUniquePathEntry<Item> {
  readonly item: Item;
  readonly shownParentPathPartCount: ShownParentPathPartCount;
}

interface ShortestUniquePathRow<Item> {
  readonly isBare: boolean;
  readonly item: Item;
  readonly parts: BacklinkTitleParts;
  // eslint-disable-next-line typescript-dev-toolkit/readonly-interface-members -- Each expanding round grows the count in place.
  shownCount: number;
}

/**
 * The shortest unique path: every row starts at its minimum depth, and each round adds one parent folder to every row
 * whose label still collides with another row's, until no label collides or no colliding row has a folder left.
 *
 * The expanding loop is adapted from the `Unique Tab Labels` plugin (0BSD), which labels workspace tabs the same way.
 * Labels compare case-insensitively, as there.
 *
 * @param items - The rows the list renders.
 * @param getTitleParts - Reads what a row can show.
 * @param settings - The plugin settings.
 * @returns One entry per row, in the same order.
 */
export function computeShortestUniqueParentPathPartCounts<Item>(
  items: readonly Item[],
  getTitleParts: (item: Item) => BacklinkTitleParts,
  settings: BacklinkTitleSettings
): ShortestUniquePathEntry<Item>[] {
  const minimumCount = settings.pathDepth > 0 ? settings.pathDepth - 1 : 0;
  const partsList = items.map((item) => ({ item, parts: getTitleParts(item) }));

  const nameCounts = new Map<string, number>();
  for (const { parts } of partsList) {
    const nameKey = parts.fileNamePart.toLocaleLowerCase();
    nameCounts.set(nameKey, (nameCounts.get(nameKey) ?? 0) + 1);
  }

  const rows = partsList.map(({ item, parts }): ShortestUniquePathRow<Item> => {
    const isBare = settings.shouldShowPathForDuplicatesOnly && nameCounts.get(parts.fileNamePart.toLocaleLowerCase()) === 1;
    return { isBare, item, parts, shownCount: isBare ? 0 : Math.min(minimumCount, parts.parentPathParts.length) };
  });

  let hasExpanded = true;
  while (hasExpanded) {
    hasExpanded = false;

    const rowsByLabel = new Map<string, ShortestUniquePathRow<Item>[]>();
    for (const row of rows) {
      const label = buildLabelKey(row.parts, row.shownCount);
      const collidingRows = rowsByLabel.get(label);
      if (collidingRows) {
        collidingRows.push(row);
      } else {
        rowsByLabel.set(label, [row]);
      }
    }

    for (const collidingRows of rowsByLabel.values()) {
      if (collidingRows.length <= 1) {
        continue;
      }

      for (const row of collidingRows) {
        if (!(row.shownCount < row.parts.parentPathParts.length)) {
          continue;
        }

        row.shownCount++;
        hasExpanded = true;
      }
    }
  }

  return rows.map(({ isBare, item, shownCount }) => ({ item, shownParentPathPartCount: { isBare, shownCount } }));
}

/**
 * How many parent folders a row shows outside the shortest-unique-path mode: `pathDepth` counts the name as one level,
 * and `0` shows them all.
 *
 * @param parentPathPartsCount - How many parent folders the row has.
 * @param settings - The plugin settings.
 * @returns The count.
 */
export function getFixedParentPathPartCount(parentPathPartsCount: number, settings: BacklinkTitleSettings): ShownParentPathPartCount {
  const shownCount = settings.pathDepth > 0 ? Math.min(parentPathPartsCount, settings.pathDepth - 1) : parentPathPartsCount;
  return { isBare: false, shownCount };
}

/**
 * The parent folders a row shows, innermost last, with an ellipsis first where folders are hidden.
 *
 * @param parentPathParts - All parent folders of the row, outermost first.
 * @param shownParentPathPartCount - How many of them to show.
 * @param settings - The plugin settings.
 * @returns The shown parts.
 */
export function getShownParentPathParts(
  parentPathParts: readonly string[],
  shownParentPathPartCount: ShownParentPathPartCount,
  settings: BacklinkTitleSettings
): string[] {
  const shownParts = parentPathParts.slice(parentPathParts.length - shownParentPathPartCount.shownCount);
  if (
    shownParentPathPartCount.shownCount < parentPathParts.length && settings.shouldShowEllipsisForSkippedPathParts
    && !shownParentPathPartCount.isBare
  ) {
    shownParts.unshift('...');
  }
  return shownParts;
}

function buildLabelKey(parts: BacklinkTitleParts, count: number): string {
  return [...parts.parentPathParts.slice(parts.parentPathParts.length - count), parts.fileNamePart].join(KEY_SEPARATOR).toLocaleLowerCase();
}
