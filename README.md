# Sirius OS Themes

Shared GTK themes for Sirius OS applications. Each theme lives in its own
directory with an install/uninstall script, a palette README, and a preview
screenshot.

## Available themes

### Mocha Blue

A dark GTK4/libadwaita theme inspired by Catppuccin Mocha with gradient-blue
accents, plus a matching GNOME Shell 51 theme. See the
[Mocha Blue README](mocha-blue/README.md) for the full palette, limits, and
details.

![Mocha Blue GTK4 preview](mocha-blue/screenshots/preview.png)

Install and apply:

```bash
git clone https://github.com/jonathonp3/sirius-os-themes.git
cd sirius-os-themes
./mocha-blue/install.sh
gsettings set org.gnome.desktop.interface gtk-theme 'mocha-blue'
```

Uninstall:

```bash
./mocha-blue/install.sh --uninstall
```

### Vague Dusk

A dark GTK4/libadwaita theme inspired by Vague GTK. See the
[Vague Dusk README](vague-dusk/README.md) for the full palette, known visual
limitations, and verification results.

![Vague Dusk GTK4 preview](vague-dusk/screenshots/preview.png)

Install and apply:

```bash
./vague-dusk/install.sh
gsettings set org.gnome.desktop.interface gtk-theme 'vague-dusk'
```

Uninstall:

```bash
./vague-dusk/install.sh --uninstall
```

### Rose Pine Ink

A dark GTK4/libadwaita theme inspired by Rosé Pine, using deep ink-purple
surfaces, muted lavender text, and iris/rose accents. See the
[Rose Pine Ink README](rose-pine-ink/README.md) for the palette and verification
results.

![Rose Pine Ink GTK4 preview](rose-pine-ink/screenshots/preview.png)

Install and apply:

```bash
./rose-pine-ink/install.sh
gsettings set org.gnome.desktop.interface gtk-theme 'rose-pine-ink'
```

Uninstall:

```bash
./rose-pine-ink/install.sh --uninstall
```

Themes currently target GTK4. Some libadwaita apps may override custom theme
styles, and GTK3 is not tested yet.

## GNOME Shell Quick Theme Switcher

`gnome-shell-extension/quick-theme-switcher` adds a **Theme** tile to GNOME
quick settings. It lists Default, Dark, and installed GTK4 themes such as Mocha Blue, and
switches the matching GNOME Shell theme when User Themes is enabled.

See [the extension README](gnome-shell-extension/quick-theme-switcher/README.md)
for installation details.
