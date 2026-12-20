# Mocha Blue

A dark GTK4/libadwaita theme inspired by Catppuccin Mocha with gradient-blue accents.

## Palette

| Role | Color |
|------|-------|
| Base | `#1e1e2e` |
| Mantle | `#181825` |
| Crust | `#11111b` |
| Surface | `#313244` |
| Overlay | `#45475a` |
| Text | `#cdd6f4` |
| Subtle text | `#a6adc8` |
| Blue | `#89b4fa` |
| Lavender | `#b4befe` |
| Green | `#a6e3a1` |
| Yellow | `#f9e2af` |
| Red | `#f38ba8` |

## Install

```bash
./install.sh
```

Or manually:

```bash
mkdir -p ~/.local/share/themes/mocha-blue
cp -r gtk-4.0 ~/.local/share/themes/mocha-blue/
```

## Uninstall

```bash
./install.sh --uninstall
```

## Apply

```bash
gsettings set org.gnome.desktop.interface gtk-theme 'mocha-blue'
```

## Verification

![Mocha Blue GTK4 preview](screenshots/preview.png)

- GTK 4.24.2 `GtkCssProvider` parse: 0 errors
- Previewed with a real GTK4 widget window containing a headerbar, buttons,
  entry, switch, checkbox, spinbutton, scale, progressbar, listbox, frame and
  text view
- `install.sh` tested against a temporary home directory
- Not yet visually tested with GNOME Settings, Files or Text Editor
- Not tested with libadwaita demo apps

## Limitations

- Some apps with custom CSS may not fully respect theme colors.
- libadwaita apps may override some widget styles.
- Not tested on GTK3 applications.

## GNOME Shell theme

Mocha Blue now includes a matching GNOME Shell 51 stylesheet at
`gnome-shell/gnome-shell.css`.

Install it with the theme, then enable the **User Themes** extension and select
`mocha-blue` as the Shell theme:

```bash
gnome-extensions enable user-theme@gnome-shell-extensions.gcampax.github.com
gsettings --schemadir ~/.local/share/gnome-shell/extensions/user-theme@gnome-shell-extensions.gcampax.github.com/schemas   set org.gnome.shell.extensions.user-theme name 'mocha-blue'
```

The Quick Theme Switcher extension can also switch the Shell theme automatically.
