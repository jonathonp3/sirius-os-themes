#!/usr/bin/env python3
import gi
gi.require_version('Gtk', '4.0')
from gi.repository import Gtk, Gio

class PreviewWindow(Gtk.ApplicationWindow):
    def __init__(self, app):
        super().__init__(application=app, title="Rose Pine Ink Preview")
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
            row = Gtk.Label(label=f"List item {i+1}")
            row.set_margin_top(8)
            row.set_margin_bottom(8)
            row.set_margin_start(12)
            row.set_margin_end(12)
            listbox.append(row)
        listbox.set_selection_mode(Gtk.SelectionMode.SINGLE)
        scrolled.set_child(listbox)
        main_box.append(scrolled)
        
        self.set_child(main_box)

class PreviewApp(Gtk.Application):
    def __init__(self):
        super().__init__(application_id="org.rosepineink.preview")
    
    def do_activate(self):
        win = PreviewWindow(self)
        win.present()
        # Auto-quit after 12 seconds
        Gio.timeout_add_seconds(12, lambda: self.quit() or True)

if __name__ == "__main__":
    app = PreviewApp()
    app.run(None)
