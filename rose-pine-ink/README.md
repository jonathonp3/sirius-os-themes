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
- Preview script applies the theme with Gtk.Settings and captures the real
  924×724 preview window
- Vision critique performed on the actual dark-theme screenshot using the
  multimodal local model:
  - No blocking contrast, readability, or broken-widget issues
  - Disabled button label is muted but intentionally low contrast
  - Unchecked checkbox and off toggle outlines are legible but low contrast

## Limitations

- This is a GTK4 theme only; GTK3 applications will not use it
- libadwaita apps may override some styling
- Some disabled/unchecked controls have intentionally muted contrast

## Files

- `gtk-4.0/gtk.css` — main stylesheet
- `install.sh` — installer with --uninstall support
- `preview.py` — plain GTK4 widget preview
- `screenshots/preview.png` — verified dark-theme preview screenshot
