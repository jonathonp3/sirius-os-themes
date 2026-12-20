# Quick Theme Switcher

A GNOME Shell extension that adds a **Theme** tile to Quick Settings.

It lists:

- Default
- Dark
- Installed GTK4 themes discovered from user and system theme directories, including Mocha Blue

Selecting a custom theme sets `gtk-theme`, uses the dark color scheme, and
installs the theme CSS as `~/.config/gtk-4.0/gtk.css` so libadwaita/GTK4 apps
use it without per-app configuration. Built-in Default and Dark set `gtk-theme`
to Adwaita, switch `color-scheme`, and restore any previous user `gtk.css`.

GNOME Shell (top bar, overview, quick settings) uses a separate shell theme and
is not changed by a GTK4 CSS theme.

## Install

```bash
mkdir -p ~/.local/share/gnome-shell/extensions
cp -r quick-theme-switcher ~/.local/share/gnome-shell/extensions/quick-theme-switcher@jonathonp3.github.io
```

Log out and back in, then run:

```bash
gnome-extensions enable quick-theme-switcher@jonathonp3.github.io
```

The tile appears in the Quick Settings panel after the shell reloads.
