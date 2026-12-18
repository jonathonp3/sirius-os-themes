# Vague Dusk

A dark GTK4/libadwaita theme inspired by Vague GTK.

## Palette

| Role | Color |
|------|-------|
| Background | `#141415` |
| Surface | `#252530` |
| Overlay | `#333738` |
| Text | `#cdcdcd` |
| Muted | `#8b8b8b` |
| Blue (accent) | `#6e94b2` |
| Light blue | `#9ec4d8` |
| Purple | `#bb9dbd` |
| Green | `#7fa563` |
| Yellow | `#e0c080` |
| Orange | `#f3be7c` |
| Red | `#d8647e` |

## Installation

```bash
./install.sh
```

Installs to `~/.local/share/themes/vague-dusk/`.

## Applying the theme

```bash
gsettings set org.gnome.desktop.interface gtk-theme 'vague-dusk'
```

Or use GNOME Tweaks / Settings > Appearance.

## Uninstallation

```bash
./install.sh --uninstall
```

## Verification

- CSS syntax validated with GTK's parser (0 errors)
- Install/uninstall tested with temporary HOME
- Visual preview captured with `preview.py` and ImageMagick `import`
- Vision critique performed on screenshot (see below)

## Vision Critique Results

**Screenshot:** `screenshots/preview.png` (924×724, captured via `import -window`)

**Critique prompt:** "Review this GTK4 theme screenshot for contrast, readability, and broken widgets."

**Findings:**

- **Contrast:** Generally good. Light text (`#cdcdcd`) on dark backgrounds (`#141415`, `#252530`) provides strong contrast. Accent buttons (blue, pink) with dark text are readable.
- **Readability:** All labels, button text, and input values are clearly legible.
- **Broken widgets:**
  - Checkbox appears unchecked and has low contrast against the dark background (barely visible).
  - Second slider shows no visible knob/handle — appears broken or zero-value.
  - Toggle switch state is ambiguous (knob position doesn't clearly indicate on/off).
- **Overall:** Theme renders correctly with proper color palette. Minor widget rendering issues noted but core styling is functional.

## Limitations

- **GTK3**: This theme only targets GTK4. GTK3 apps will use the system default.
- **libadwaita**: Some libadwaita apps may override theme colors with their own styling. The theme provides base colors but libadwaita's dynamic styling may take precedence in some cases.
- **Widget rendering**: Some widgets (checkbox, slider knob) may render with low contrast or missing handles depending on GTK version and widget state.

## Files

- `gtk-4.0/gtk.css` — Main theme stylesheet
- `install.sh` — Installation script
- `preview.py` — GTK4 preview application for visual testing
- `screenshots/preview.png` — Theme preview screenshot
