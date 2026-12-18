import gi

gi.require_version("Gtk", "4.0")
from gi.repository import GLib, Gtk


def main() -> int:
    Gtk.init()
    settings = Gtk.Settings.get_default()
    settings.set_property("gtk-theme-name", "vague-dusk")
    settings.set_property("gtk-application-prefer-dark-theme", True)
    print("gtk-theme-name:", settings.get_property("gtk-theme-name"), flush=True)

    win = Gtk.Window()
    win.set_title("Vague Dusk Preview")
    win.set_default_size(900, 700)

    header = Gtk.HeaderBar()
    header.set_title_widget(Gtk.Label(label="Vague Dusk Preview"))
    open_button = Gtk.Button(label="Open")
    header.pack_start(open_button)
    header.pack_end(Gtk.Button(label="Menu"))
    win.set_titlebar(header)

    root = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=12)
    for side in ("top", "bottom", "start", "end"):
        getattr(root, f"set_margin_{side}")(18)
    win.set_child(root)

    row = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8)
    row.append(Gtk.Button(label="Default"))
    suggested = Gtk.Button(label="Suggested")
    suggested.add_css_class("suggested-action")
    row.append(suggested)
    destructive = Gtk.Button(label="Destructive")
    destructive.add_css_class("destructive-action")
    row.append(destructive)
    root.append(row)

    entry = Gtk.Entry()
    entry.set_placeholder_text("Search…")
    entry.set_text("Vague Dusk")
    root.append(entry)

    controls = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=18)
    controls.append(Gtk.Switch())
    controls.append(Gtk.CheckButton(label="Checkbox"))
    spin = Gtk.SpinButton.new_with_range(0, 100, 1)
    spin.set_value(42)
    controls.append(spin)
    root.append(controls)

    scale = Gtk.Scale.new_with_range(Gtk.Orientation.HORIZONTAL, 0, 100, 1)
    scale.set_value(68)
    root.append(scale)

    progress = Gtk.ProgressBar()
    progress.set_fraction(0.68)
    root.append(progress)

    listbox = Gtk.ListBox()
    listbox.add_css_class("boxed-list")
    for text in ("First item", "Second item", "Third item"):
        listbox.append(Gtk.Label(label=text, xalign=0))
    root.append(listbox)

    frame = Gtk.Frame(label="Card")
    frame.set_child(Gtk.Label(label="Vague Dusk content", xalign=0))
    root.append(frame)

    textview = Gtk.TextView()
    textview.get_buffer().set_text("Selected text in a text view")
    scroll = Gtk.ScrolledWindow()
    scroll.set_min_content_height(100)
    scroll.set_child(textview)
    root.append(scroll)

    win.present()
    loop = GLib.MainLoop()
    GLib.timeout_add_seconds(12, lambda *_: (loop.quit(), False)[1])
    loop.run()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
