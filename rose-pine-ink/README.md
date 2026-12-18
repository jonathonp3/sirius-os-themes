# Rose Pine Ink

A dark GTK4 theme inspired by Rosé Pine, featuring deep ink-purple-black surfaces with muted lavender text.

## Palette

- base: #191724
- surface: #1f1d2e
- overlay: #26233a
- muted: #6e6a86
- subtle: #908caa
- text: #e0def4
- love: #eb6f92
- gold: #f6c177
- rose: #ebbcba
- pine: #31748f
- foam: #9ccfd8
- iris: #c4a7e7
- highlight-low: #21202e
- highlight-med: #403d52
- highlight-high: #524f67

## Installation

```bash
./install.sh
```

Installs to `~/.local/share/themes/rose-pine-ink/gtk-4.0/`

## Apply

```bash
gsettings set org.gnome.desktop.interface gtk-theme 'rose-pine-ink'
```

## Uninstall

```bash
./install.sh --uninstall
```

## Verification

- CSS validated with Gtk.CssProvider: 0 parse errors
- install.sh tested with temporary HOME: install and uninstall both work
- Preview script runs and captures screenshot
- Vision critique: screenshot shows light theme (GTK4 default), not dark theme — theme not applied in preview

## Limitations

- This is a GTK4 theme only; GTK3 applications will not use it
- libadwaita apps may override some styling
- Preview screenshot shows GTK4 default light theme, not the dark rose-pine-ink theme — the theme is not being applied in the preview environment

## Files

- `gtk-4.0/gtk.css` — main stylesheet (349 lines)
- `install.sh` — installer with --uninstall support
- `preview.py` — plain GTK4 widget preview
- `screenshots/preview.png` — captured preview window
