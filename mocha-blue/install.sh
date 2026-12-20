#!/usr/bin/env bash
set -euo pipefail

THEME_NAME="mocha-blue"
INSTALL_DIR="${HOME}/.local/share/themes/${THEME_NAME}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

usage() {
  echo "Usage: $0 [--uninstall]"
  echo "  Install or uninstall the ${THEME_NAME} GTK4/libadwaita theme."
}

uninstall() {
  if [[ -d "${INSTALL_DIR}" ]]; then
    rm -rf "${INSTALL_DIR}"
    echo "Removed ${INSTALL_DIR}"
  else
    echo "Theme not installed at ${INSTALL_DIR}"
  fi
}

install() {
  mkdir -p "${INSTALL_DIR}"
  cp -r "${SCRIPT_DIR}/gtk-4.0" "${INSTALL_DIR}/"
  if [[ -d "${SCRIPT_DIR}/gnome-shell" ]]; then
    cp -r "${SCRIPT_DIR}/gnome-shell" "${INSTALL_DIR}/"
  fi
  echo "Installed ${THEME_NAME} to ${INSTALL_DIR}"
  echo "Apply with: gsettings set org.gnome.desktop.interface gtk-theme '${THEME_NAME}'"
}

case "${1:-}" in
  --uninstall|-u) uninstall ;;
  --help|-h) usage ;;
  "") install ;;
  *) usage; exit 1 ;;
esac
