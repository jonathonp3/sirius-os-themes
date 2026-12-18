#!/bin/bash
set -e

THEME_NAME="vague-dusk"
INSTALL_DIR="$HOME/.local/share/themes/$THEME_NAME"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

usage() {
  echo "Usage: $0 [--uninstall]"
  echo "  Install or uninstall the $THEME_NAME GTK4 theme"
  echo "  --uninstall  Remove the theme from $INSTALL_DIR"
}

if [[ "$1" == "--uninstall" || "$1" == "-u" ]]; then
  if [[ -d "$INSTALL_DIR" ]]; then
    rm -rf "$INSTALL_DIR"
    echo "Uninstalled $THEME_NAME from $INSTALL_DIR"
  else
    echo "Theme not installed at $INSTALL_DIR"
  fi
  exit 0
fi

if [[ "$1" == "--help" || "$1" == "-h" ]]; then
  usage
  exit 0
fi

if [[ -n "$1" ]]; then
  echo "Unknown option: $1"
  usage
  exit 1
fi

echo "Installing $THEME_NAME GTK4 theme..."
mkdir -p "$INSTALL_DIR/gtk-4.0"
cp -r "$SCRIPT_DIR/gtk-4.0/"* "$INSTALL_DIR/gtk-4.0/"
echo "Installed to $INSTALL_DIR"
echo ""
echo "To apply the theme:"
echo "  gsettings set org.gnome.desktop.interface gtk-theme '$THEME_NAME'"
echo ""
echo "Or set it via GNOME Tweaks / Settings > Appearance"
