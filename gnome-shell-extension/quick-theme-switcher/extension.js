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

function themeLabel(name) {
    return name
        .split(/[-_]+/)
        .filter(Boolean)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

function discoverThemes() {
    const directories = [
        GLib.build_filenamev([GLib.get_user_data_dir(), 'themes']),
        GLib.build_filenamev([GLib.get_home_dir(), '.themes']),
        ...GLib.get_system_data_dirs().map(dir =>
            GLib.build_filenamev([dir, 'themes'])),
    ];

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
            'changed::gtk-theme', () => this._sync());
        this._colorSchemeChangedId = this._settings.connect(
            'changed::color-scheme', () => this._sync());
        this._sync();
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
            this._sync();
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
