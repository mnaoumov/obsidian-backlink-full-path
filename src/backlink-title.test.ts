import {
  describe,
  expect,
  it
} from 'vitest';

import type {
  BacklinkTitleParts,
  BacklinkTitleSettings
} from './backlink-title.ts';

import {
  computeShortestUniqueParentPathPartCounts,
  getFixedParentPathPartCount,
  getShownParentPathParts
} from './backlink-title.ts';

const DEFAULT_SETTINGS: BacklinkTitleSettings = {
  pathDepth: 0,
  shouldShowEllipsisForSkippedPathParts: false,
  shouldShowPathForDuplicatesOnly: false
};

describe('computeShortestUniqueParentPathPartCounts', () => {
  it('should show a unique name alone', () => {
    expect(getCounts(['a/b/topic.md', 'c/other.md'])).toEqual([0, 0]);
  });

  it('should add parent folders only until colliding names differ', () => {
    expect(getCounts(['Projects/Alpha/Meeting.md', 'Projects/Beta/Meeting.md', 'Notes/Meeting.md', 'Shared topic.md'])).toEqual([1, 1, 1, 0]);
  });

  it('should keep growing while the parents still collide', () => {
    expect(getCounts(['x/a/same/note.md', 'y/a/same/note.md', 'z/note.md'])).toEqual([3, 3, 1]);
  });

  it('should grow only the rows that still collide', () => {
    expect(getCounts(['a/x/note.md', 'b/x/note.md', 'c/y/note.md'])).toEqual([2, 2, 1]);
  });

  it('should compare labels case-insensitively', () => {
    expect(getCounts(['a/Note.md', 'b/note.md'])).toEqual([1, 1]);
  });

  it('should stop when a colliding row has no folder left', () => {
    expect(getCounts(['note.md', 'a/note.md'])).toEqual([0, 1]);
  });

  it('should start at the path depth as a minimum', () => {
    expect(getCounts(['a/b/c/topic.md', 'a/x/note.md', 'b/x/note.md'], { pathDepth: 2 })).toEqual([1, 2, 2]);
  });

  it('should leave a unique name bare in the duplicates-only mode', () => {
    expect(
      computeShortestUniqueParentPathPartCounts(
        ['a/b/topic.md', 'a/note.md', 'b/note.md'],
        (path) => toTitleParts(path),
        { ...DEFAULT_SETTINGS, pathDepth: 3, shouldShowPathForDuplicatesOnly: true }
      ).map((entry) => entry.shownParentPathPartCount)
    ).toEqual([
      { isBare: true, shownCount: 0 },
      { isBare: false, shownCount: 1 },
      { isBare: false, shownCount: 1 }
    ]);
  });

  it('should return nothing for no rows', () => {
    expect(getCounts([])).toEqual([]);
  });
});

describe('getFixedParentPathPartCount', () => {
  it('should show every folder for path depth 0', () => {
    expect(getFixedParentPathPartCount(3, DEFAULT_SETTINGS)).toEqual({ isBare: false, shownCount: 3 });
  });

  it('should count the name as one level of the path depth', () => {
    expect(getFixedParentPathPartCount(3, { ...DEFAULT_SETTINGS, pathDepth: 2 })).toEqual({ isBare: false, shownCount: 1 });
  });

  it('should not show more folders than there are', () => {
    expect(getFixedParentPathPartCount(1, { ...DEFAULT_SETTINGS, pathDepth: 5 })).toEqual({ isBare: false, shownCount: 1 });
  });
});

describe('getShownParentPathParts', () => {
  it('should show the innermost folders', () => {
    expect(getShownParentPathParts(['a', 'b', 'c'], { isBare: false, shownCount: 2 }, DEFAULT_SETTINGS)).toEqual(['b', 'c']);
  });

  it('should show nothing for a count of 0', () => {
    expect(getShownParentPathParts(['a', 'b'], { isBare: false, shownCount: 0 }, DEFAULT_SETTINGS)).toEqual([]);
  });

  it('should add an ellipsis where folders are hidden', () => {
    const settings = { ...DEFAULT_SETTINGS, shouldShowEllipsisForSkippedPathParts: true };
    expect(getShownParentPathParts(['a', 'b'], { isBare: false, shownCount: 1 }, settings)).toEqual(['...', 'b']);
  });

  it('should add no ellipsis when every folder is shown', () => {
    const settings = { ...DEFAULT_SETTINGS, shouldShowEllipsisForSkippedPathParts: true };
    expect(getShownParentPathParts(['a', 'b'], { isBare: false, shownCount: 2 }, settings)).toEqual(['a', 'b']);
  });

  it('should add no ellipsis to a bare row', () => {
    const settings = { ...DEFAULT_SETTINGS, shouldShowEllipsisForSkippedPathParts: true };
    expect(getShownParentPathParts(['a', 'b'], { isBare: true, shownCount: 0 }, settings)).toEqual([]);
  });
});

function getCounts(paths: readonly string[], settings: Partial<BacklinkTitleSettings> = {}): number[] {
  return computeShortestUniqueParentPathPartCounts(paths, (path) => toTitleParts(path), { ...DEFAULT_SETTINGS, ...settings })
    .map((entry) => entry.shownParentPathPartCount.shownCount);
}

function toTitleParts(path: string): BacklinkTitleParts {
  const parts = path.split('/');
  return {
    fileNamePart: parts.at(-1) ?? '',
    parentPathParts: parts.slice(0, -1)
  };
}
