import type { SettingDefinitionItem } from 'obsidian';

import { appendCodeBlock } from '@mnaoumov/obsidian-lib/html-element';
import { PluginSettingsTabBase } from '@mnaoumov/obsidian-lib/plugin/plugin-settings-tab';

import type { PluginSettings } from './plugin-settings.ts';

export class PluginSettingsTab extends PluginSettingsTabBase<PluginSettings> {
  protected override getSettingDefinitionItems(): SettingDefinitionItem[] {
    return [
      this.settingEx({
        desc: 'Whether to include file extension in backlinks.',
        name: 'Include extension',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldIncludeExtension', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('The depth of the path to include in backlinks.');
          f.createEl('br');
          appendCodeBlock(f, '1');
          f.appendText(' - only file name ');
          appendCodeBlock(f, 'foo.md');
          f.appendText(' (default Obsidian behavior).');
          f.createEl('br');
          appendCodeBlock(f, '2');
          f.appendText(' - file name and its parent folder ');
          appendCodeBlock(f, 'bar/foo.md');
          f.appendText(' .');
          f.createEl('br');
          appendCodeBlock(f, '3');
          f.appendText(' - file name and its parent and grandparent folders ');
          appendCodeBlock(f, 'baz/bar/foo.md');
          f.appendText(' .');
          f.createEl('br');
          f.appendText('etc.');
          f.createEl('br');
          appendCodeBlock(f, '0');
          f.appendText(' - for unlimited depth.');
        }),
        name: 'Path depth',
        render: (setting) => {
          setting.addNumber((numberComponent) => {
            this.bind({ propertyName: 'pathDepth', valueComponent: numberComponent })
              .setMin(0);
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('Whether to add parent folders only where backlink names collide.');
          f.createEl('br');
          f.appendText('If enabled, each backlink starts at the ');
          appendCodeBlock(f, 'Path depth');
          f.appendText(' (');
          appendCodeBlock(f, '0');
          f.appendText(' or ');
          appendCodeBlock(f, '1');
          f.appendText(' - the file name alone), and backlinks whose names still collide get one more parent folder at a time until they differ: ');
          appendCodeBlock(f, 'alpha/meeting.md');
          f.appendText(' and ');
          appendCodeBlock(f, 'beta/meeting.md');
          f.appendText(' beside a plain ');
          appendCodeBlock(f, 'topic.md');
          f.appendText('.');
        }),
        name: 'Shortest unique path',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldUseShortestUniquePath', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('Whether a backlink whose name is unique shows the name alone, ignoring ');
          appendCodeBlock(f, 'Path depth');
          f.appendText(' and the ellipsis.');
          f.createEl('br');
          f.appendText('Applies only when ');
          appendCodeBlock(f, 'Shortest unique path');
          f.appendText(' is enabled.');
        }),
        name: 'Show path for duplicates only',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldShowPathForDuplicatesOnly', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('Whether to show ellipsis for skipped path parts (for exceeded path depth setting).');
          f.createEl('br');
          f.appendText('If enabled, replaces skipped path parts with ellipsis: ');
          appendCodeBlock(f, '.../bar/foo.md');
          f.appendText('.');
          f.createEl('br');
          f.appendText('If disabled, hides the trimmed path parts: ');
          appendCodeBlock(f, 'bar/foo.md');
          f.appendText('.');
        }),
        name: 'Show ellipsis for skipped path parts',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldShowEllipsisForSkippedPathParts', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: 'Whether to highlight the file name.',
        name: 'Highlight file name',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldHighlightFileName', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('Whether the highlighted file name also uses a larger font.');
          f.createEl('br');
          f.appendText('If disabled, the file name is only bold, so each backlink takes no extra vertical space.');
          f.createEl('br');
          f.appendText('Applies only when ');
          appendCodeBlock(f, 'Highlight file name');
          f.appendText(' is enabled.');
        }),
        name: 'Enlarge highlighted file name',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldEnlargeHighlightedFileName', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('Whether to reverse the path parts.');
          f.createEl('br');
          f.appendText('If enabled, shows paths in reverse order: ');
          appendCodeBlock(f, 'foo.md ← bar ← baz');
          f.createEl('br');
          f.appendText('If disabled, shows paths as is: ');
          appendCodeBlock(f, 'baz/bar/foo.md');
          f.appendText('.');
        }),
        name: 'Reverse path parts',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldReversePathParts', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: 'Whether to display the parent path on a separate line.',
        name: 'Display parent path on separate line',
        render: (setting) => {
          setting.addToggle((toggle) => {
            this.bind({ propertyName: 'shouldDisplayParentPathOnSeparateLine', valueComponent: toggle });
          });
        }
      }),
      this.settingEx({
        desc: 'The paths to be treated as root paths.',
        name: 'Root paths',
        render: (setting) => {
          setting.addMultipleText((multipleText) => {
            this.bind({ propertyName: 'rootPaths', valueComponent: multipleText });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('The note property whose value replaces the file name in backlinks, e.g. ');
          appendCodeBlock(f, 'title');
          f.appendText('.');
          f.createEl('br');
          f.appendText('Notes without the property keep their file name. Leave empty to turn it off.');
        }),
        name: 'Title property',
        render: (setting) => {
          setting.addText((text) => {
            this.bind({ propertyName: 'titlePropertyName', valueComponent: text });
          });
        }
      }),
      this.settingEx({
        desc: createFragment((f) => {
          f.appendText('File names of folder notes, e.g. ');
          appendCodeBlock(f, 'index');
          f.appendText('.');
          f.createEl('br');
          f.appendText('A backlink from such a note shows its folder name instead: ');
          appendCodeBlock(f, 'projects/alpha');
          f.appendText(' instead of ');
          appendCodeBlock(f, 'projects/alpha/index.md');
          f.appendText('.');
          f.createEl('br');
          f.appendText('The title property, when set and present, takes precedence.');
        }),
        name: 'Folder note file names',
        render: (setting) => {
          setting.addMultipleText((multipleText) => {
            this.bind({ propertyName: 'folderNoteFileNames', valueComponent: multipleText });
          });
        }
      })
    ];
  }
}
