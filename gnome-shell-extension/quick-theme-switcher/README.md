# Quick Theme Switcher

A GNOME Shell extension that adds a **Theme** tile to Quick Settings.

It lists:

- Default
- Dark
- Installed GTK4 themes discovered from user and system theme directories, including Mocha Blue

Selecting a custom theme sets `gtk-theme` and uses the dark color scheme. Built-in
Default and Dark set `gtk-theme` to Adwaita and switch `color-scheme` accordingly.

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
