#!/bin/bash
set -e

THEME_NAME="rose-pine-ink"
INSTALL_DIR="$HOME/.local/share/themes/$THEME_NAME"
SRC_DIR="$(cd "$(dirname "$0")" && pwd)"

if [ "$1" = "--uninstall" ]; then
    echo "Uninstalling $THEME_NAME..."
    rm -rf "$INSTALL_DIR"
    echo "Done."
    exit 0
fi

echo "Installing $THEME_NAME to $INSTALL_DIR..."
mkdir -p "$INSTALL_DIR/gtk-4.0"
cp "$SRC_DIR/gtk-4.0/gtk.css" "$INSTALL_DIR/gtk-4.0/"
echo "Installed. Apply with: gsettings set org.gnome.desktop.interface gtk-theme '$THEME_NAME'"
