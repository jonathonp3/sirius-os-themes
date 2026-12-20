// Quick Theme Switcher — select a GTK4 theme from GNOME quick settings.
// SPDX-License-Identifier: GPL-2.0-or-later

import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import GObject from 'gi://GObject';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';
import * as QuickSettings from 'resource:///org/gnome/shell/ui/quickSettings.js';

const SETTINGS_SCHEMA = 'org.gnome.desktop.interface';
const ICON_NAME = 'applications-graphics-symbolic';
const DEFAULT_THEME = 'Adwaita';
const USER_GTK_CONFIG_DIR = GLib.build_filenamev([
    GLib.get_user_config_dir(), 'gtk-4.0',
]);
const USER_GTK_CSS = GLib.build_filenamev([USER_GTK_CONFIG_DIR, 'gtk.css']);
const USER_GTK_CSS_BACKUP = `${USER_GTK_CSS}.quick-theme-switcher-backup`;
const USER_GTK_CSS_MARKER = GLib.build_filenamev([
    USER_GTK_CONFIG_DIR, '.quick-theme-switcher-managed',
]);

function themeLabel(name) {
    return name
        .split(/[-_]+/)
        .filter(Boolean)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

function themeDirectories() {
    return [
        GLib.build_filenamev([GLib.get_user_data_dir(), 'themes']),
        GLib.build_filenamev([GLib.get_home_dir(), '.themes']),
        ...GLib.get_system_data_dirs().map(dir =>
            GLib.build_filenamev([dir, 'themes'])),
    ];
}

function discoverThemes() {
    const directories = themeDirectories();
    const names = new Set();
    for (const directory of directories) {
        let enumerator;
        try {
            enumerator = Gio.File.new_for_path(directory).enumerate_children(
                'standard::name,standard::type',
                Gio.FileQueryInfoFlags.NONE, null);
        } catch {
            continue;
        }

        while (true) {
            let info;
            try {
                info = enumerator.next_file(null);
            } catch {
                break;
            }
            if (!info)
                break;
            if (info.get_file_type() !== Gio.FileType.DIRECTORY)
                continue;

            const name = info.get_name();
            if (names.has(name))
                continue;

            const css = GLib.build_filenamev([
                directory, name, 'gtk-4.0', 'gtk.css',
            ]);
            if (GLib.file_test(css, GLib.FileTest.IS_REGULAR))
                names.add(name);
        }
    }

    return [...names].sort((a, b) =>
        themeLabel(a).localeCompare(themeLabel(b)));
}

function findThemeCss(name) {
    for (const directory of themeDirectories()) {
        const css = GLib.build_filenamev([
            directory, name, 'gtk-4.0', 'gtk.css',
        ]);
        if (GLib.file_test(css, GLib.FileTest.IS_REGULAR))
            return css;
    }
    return null;
}

function findShellCss(name) {
    for (const directory of themeDirectories()) {
        const css = GLib.build_filenamev([
            directory, name, 'gnome-shell', 'gnome-shell.css',
        ]);
        if (GLib.file_test(css, GLib.FileTest.IS_REGULAR))
            return css;
    }
    return null;
}

function shellThemeSettings() {
    const schemaId = 'org.gnome.shell.extensions.user-theme';
    const extension = 'user-theme@gnome-shell-extensions.gcampax.github.com';
    const directories = [
        GLib.build_filenamev([
            GLib.get_user_data_dir(), 'gnome-shell', 'extensions',
            extension, 'schemas',
        ]),
        ...GLib.get_system_data_dirs().map(dir => GLib.build_filenamev([
            dir, 'gnome-shell', 'extensions', extension, 'schemas',
        ])),
    ];
    for (const directory of directories) {
        try {
            const source = Gio.SettingsSchemaSource.new_from_directory(
                directory, Gio.SettingsSchemaSource.get_default(), false);
            const schema = source.lookup(schemaId, true);
            if (schema)
                return new Gio.Settings({settings_schema: schema});
        } catch {
            continue;
        }
    }
    return null;
}

function writeUserCss(themeName) {
    const source = findThemeCss(themeName);
    if (!source)
        return;

    try {
        const configDir = Gio.File.new_for_path(USER_GTK_CONFIG_DIR);
        if (!configDir.query_exists(null))
            configDir.make_directory_with_parents(null);

        const target = Gio.File.new_for_path(USER_GTK_CSS);
        const backup = Gio.File.new_for_path(USER_GTK_CSS_BACKUP);
        const marker = Gio.File.new_for_path(USER_GTK_CSS_MARKER);

        if (!marker.query_exists(null) &&
            target.query_exists(null) &&
            !backup.query_exists(null)) {
            target.move(backup, Gio.FileCopyFlags.OVERWRITE, null, null);
        }

        const [, contents] = GLib.file_get_contents(source);
        target.replace_contents(
            contents, null, false, Gio.FileCreateFlags.REPLACE_DESTINATION, null);
        marker.replace_contents(
            new Uint8Array(0), null, false,
            Gio.FileCreateFlags.REPLACE_DESTINATION, null);
    } catch (error) {
        console.warn(`Quick Theme Switcher: could not write ${USER_GTK_CSS}: ${error.message}`);
    }
}

function restoreUserCss() {
    try {
        const marker = Gio.File.new_for_path(USER_GTK_CSS_MARKER);
        if (!marker.query_exists(null))
            return;

        const target = Gio.File.new_for_path(USER_GTK_CSS);
        const backup = Gio.File.new_for_path(USER_GTK_CSS_BACKUP);
        if (target.query_exists(null))
            target.delete(null);
        if (backup.query_exists(null))
            backup.move(target, Gio.FileCopyFlags.OVERWRITE, null, null);
        marker.delete(null);
    } catch (error) {
        console.warn(`Quick Theme Switcher: could not restore ${USER_GTK_CSS}: ${error.message}`);
    }
}

const ThemeMenuToggle = GObject.registerClass(
class ThemeMenuToggle extends QuickSettings.QuickMenuToggle {
    _init(settings) {
        super._init({
            title: 'Theme',
            iconName: ICON_NAME,
            toggleMode: false,
            menuEnabled: true,
        });

        this._settings = settings;
        this._gtkThemeChangedId = 0;
        this._colorSchemeChangedId = 0;
        this._items = new Map();
        this._entries = [];

        this._buildMenu();
        this._gtkThemeChangedId = this._settings.connect(
            'changed::gtk-theme', () => this._onSettingsChanged());
        this._colorSchemeChangedId = this._settings.connect(
            'changed::color-scheme', () => this._onSettingsChanged());
        this._sync();
        this._syncUserCss();
    }

    _onSettingsChanged() {
        this._sync();
        this._syncUserCss();
    }

    _syncUserCss() {
        const theme = this._settings.get_string('gtk-theme');
        if (theme === DEFAULT_THEME || theme === 'Default')
            restoreUserCss();
        else
            writeUserCss(theme);

        const shellSettings = shellThemeSettings();
        if (shellSettings) {
            if (theme === DEFAULT_THEME || theme === 'Default' ||
                !findShellCss(theme)) {
                shellSettings.set_string('name', '');
            } else {
                shellSettings.set_string('name', theme);
            }
        }
    }

    _buildMenu() {
        const builtins = [
            {
                id: 'builtin:default',
                label: 'Default',
                gtkTheme: DEFAULT_THEME,
                colorScheme: 'default',
            },
            {
                id: 'builtin:dark',
                label: 'Dark',
                gtkTheme: DEFAULT_THEME,
                colorScheme: 'prefer-dark',
            },
        ];

        const current = this._settings.get_string('gtk-theme');
        const custom = discoverThemes()
            .filter(name => name !== DEFAULT_THEME && name !== 'Default')
            .map(name => ({
                id: name,
                label: themeLabel(name),
                gtkTheme: name,
                colorScheme: 'prefer-dark',
            }));
        if (current && current !== DEFAULT_THEME &&
            !custom.some(entry => entry.id === current)) {
            custom.push({
                id: current,
                label: themeLabel(current),
                gtkTheme: current,
                colorScheme: 'prefer-dark',
            });
        }

        this._entries = [...builtins, ...custom];

        const builtinSection = new PopupMenu.PopupMenuSection();
        for (const entry of builtins) {
            builtinSection.addMenuItem(this._makeItem(entry));
        }
        this.menu.addMenuItem(builtinSection);

        if (custom.length > 0) {
            this.menu.addMenuItem(new PopupMenu.PopupSeparatorMenuItem());
            const customSection = new PopupMenu.PopupMenuSection();
            for (const entry of custom) {
                customSection.addMenuItem(this._makeItem(entry));
            }
            this.menu.addMenuItem(customSection);
        }
    }

    _makeItem(entry) {
        const item = new PopupMenu.PopupMenuItem(entry.label);
        item.connect('activate', () => {
            this._settings.set_string('gtk-theme', entry.gtkTheme);
            this._settings.set_string('color-scheme', entry.colorScheme);
        });
        this._items.set(entry.id, item);
        return item;
    }

    _currentId() {
        const theme = this._settings.get_string('gtk-theme');
        if (theme === DEFAULT_THEME || theme === 'Default') {
            return this._settings.get_string('color-scheme') === 'prefer-dark'
                ? 'builtin:dark'
                : 'builtin:default';
        }
        return theme;
    }

    _sync() {
        const current = this._currentId();
        const entry = this._entries.find(entry => entry.id === current);
        const label = entry ? entry.label : themeLabel(current);

        this.subtitle = label;
        this.menu.setHeader(Gio.icon_new_for_string(ICON_NAME), 'Theme', label);

        for (const [id, item] of this._items) {
            item.setOrnament(id === current
                ? PopupMenu.Ornament.DOT
                : PopupMenu.Ornament.NONE);
        }
    }

    destroy() {
        if (this._gtkThemeChangedId)
            this._settings.disconnect(this._gtkThemeChangedId);
        if (this._colorSchemeChangedId)
            this._settings.disconnect(this._colorSchemeChangedId);
        this._gtkThemeChangedId = 0;
        this._colorSchemeChangedId = 0;
        this._items.clear();
        this._entries = [];
        this._settings = null;
        super.destroy();
    }
});

const ThemeIndicator = GObject.registerClass(
class ThemeIndicator extends QuickSettings.SystemIndicator {
    _init(settings) {
        super._init();
        this.quickSettingsItems.push(new ThemeMenuToggle(settings));
    }

    destroy() {
        this.quickSettingsItems.forEach(item => item.destroy());
        super.destroy();
    }
});

export default class QuickThemeSwitcherExtension extends Extension {
    enable() {
        this._settings = new Gio.Settings({schema_id: SETTINGS_SCHEMA});
        this._indicator = new ThemeIndicator(this._settings);
        Main.panel.statusArea.quickSettings.addExternalIndicator(this._indicator);
    }

    disable() {
        this._indicator?.destroy();
        this._indicator = null;
        this._settings = null;
    }
}
