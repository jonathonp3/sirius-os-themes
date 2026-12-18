#!/usr/bin/env python3
import gi
gi.require_version('Gtk', '4.0')
from gi.repository import GLib, Gtk

class PreviewWindow(Gtk.Window):
    def __init__(self):
        super().__init__()
        self.set_title("Rose Pine Ink Preview")
        self.set_default_size(900, 700)
        
        header = Gtk.HeaderBar()
        header.set_show_title_buttons(True)
        header.set_title_widget(Gtk.Label(label="Rose Pine Ink Preview"))
        self.set_titlebar(header)
        
        main_box = Gtk.Box(orientation=Gtk.Orientation.VERTICAL, spacing=12)
        main_box.set_margin_top(12)
        main_box.set_margin_bottom(12)
        main_box.set_margin_start(12)
        main_box.set_margin_end(12)
        
        # Buttons
        btn_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=8)
        btn_box.append(Gtk.Button(label="Normal"))
        btn_box.append(Gtk.Button(label="Suggested", css_classes=["suggested-action"]))
        btn_box.append(Gtk.Button(label="Destructive", css_classes=["destructive-action"]))
        btn_box.append(Gtk.Button(label="Disabled", sensitive=False))
        main_box.append(btn_box)
        
        # Entry
        entry = Gtk.Entry()
        entry.set_placeholder_text("Type something...")
        main_box.append(entry)
        
        # Switch and Check
        toggle_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=16)
        toggle_box.append(Gtk.Switch())
        toggle_box.append(Gtk.CheckButton(label="Checkbox"))
        main_box.append(toggle_box)
        
        # Spinbutton and Scale
        spin_box = Gtk.Box(orientation=Gtk.Orientation.HORIZONTAL, spacing=16)
        spin_box.append(Gtk.SpinButton(adjustment=Gtk.Adjustment(value=50, lower=0, upper=100, step_increment=1)))
        scale = Gtk.Scale(orientation=Gtk.Orientation.HORIZONTAL)
        scale.set_adjustment(Gtk.Adjustment(value=50, lower=0, upper=100, step_increment=1))
        scale.set_hexpand(True)
        spin_box.append(scale)
        main_box.append(spin_box)
        
        # Progressbar
        prog = Gtk.ProgressBar()
        prog.set_fraction(0.65)
        main_box.append(prog)
        
        # List
        scrolled = Gtk.ScrolledWindow()
        scrolled.set_vexpand(True)
        listbox = Gtk.ListBox()
        for i in range(5):
            row = Gtk.Label(label=f"List item {i+1}", xalign=0)
            row.set_hexpand(True)
            row.set_margin_top(8)
            row.set_margin_bottom(8)
            row.set_margin_start(12)
            row.set_margin_end(12)
            listbox.append(row)
        listbox.set_selection_mode(Gtk.SelectionMode.SINGLE)
        scrolled.set_child(listbox)
        main_box.append(scrolled)
        
        self.set_child(main_box)

def main():
    Gtk.init()
    settings = Gtk.Settings.get_default()
    settings.set_property("gtk-theme-name", "rose-pine-ink")
    settings.set_property("gtk-application-prefer-dark-theme", True)
    print("gtk-theme-name:", settings.get_property("gtk-theme-name"), flush=True)
    win = PreviewWindow()
    win.present()
    loop = GLib.MainLoop()
    GLib.timeout_add_seconds(12, lambda *_: (loop.quit(), False)[1])
    loop.run()

if __name__ == "__main__":
    main()
