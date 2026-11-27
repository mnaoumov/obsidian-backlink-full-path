export class PluginSettings {
  public folderNoteFileNames: string[] = [];

  public pathDepth = 0;

  public rootPaths: string[] = [];

  public shouldDisplayParentPathOnSeparateLine = false;

  public shouldEnlargeHighlightedFileName = true;

  public shouldHighlightFileName = true;

  public shouldIncludeExtension = true;

  public shouldReversePathParts = false;

  public shouldShowEllipsisForSkippedPathParts = true;

  public shouldShowPathForDuplicatesOnly = false;

  public shouldUseShortestUniquePath = false;

  public titlePropertyName = '';
}
