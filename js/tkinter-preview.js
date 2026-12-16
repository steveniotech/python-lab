// Interactive Browser Simulator for Python Tkinter (Lessons 27-29)
// Allows students to see and click their real Python tkinter widgets live in the browser!

export class TkinterPreviewRenderer {
  constructor(titleEl, bodyEl) {
    this.titleEl = titleEl;
    this.bodyEl = bodyEl;
    this.onCallback = null;
  }

  reset() {
    this.titleEl.textContent = 'Tkinter App Preview';
    this.bodyEl.style.background = '#f1f5f9';
    this.bodyEl.innerHTML =
      '<p class="tk-placeholder">Click <strong>▶ Run Code</strong> to launch your interactive Tkinter window preview here!</p>';
  }

  renderState(state, triggerCallback, syncEntryValue) {
    if (!state || !state.created) {
      return;
    }

    this.titleEl.textContent = state.title || 'tk';
    this.bodyEl.style.background = state.bg || '#f1f5f9';
    this.bodyEl.innerHTML = '';

    const widgets = state.widgets || [];
    if (widgets.length === 0) {
      this.bodyEl.innerHTML =
        '<p class="tk-placeholder">Window created! Add a <code>Label</code>, <code>Entry</code>, or <code>Button</code> and call <code>.pack()</code>.</p>';
      return;
    }

    for (const w of widgets) {
      if (!w.packed) continue;

      if (w.kind === 'Label') {
        const el = document.createElement('div');
        el.className = 'tk-label';
        el.textContent = w.text ?? '';
        if (w.fg) el.style.color = w.fg;
        if (w.bg) {
          el.style.background = w.bg;
          el.style.padding = '4px 10px';
          el.style.borderRadius = '6px';
        }
        if (w.fontSize) el.style.fontSize = `${w.fontSize}px`;
        this.bodyEl.appendChild(el);
      } else if (w.kind === 'Entry') {
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'tk-entry';
        input.value = w.value ?? '';
        input.placeholder = 'Type here…';
        input.addEventListener('input', () => {
          syncEntryValue(w.id, input.value);
        });
        this.bodyEl.appendChild(input);
      } else if (w.kind === 'Button') {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tk-button';
        btn.textContent = w.text || 'Button';
        if (w.bg) btn.style.background = w.bg;
        if (w.fg) btn.style.color = w.fg;
        btn.addEventListener('click', () => {
          triggerCallback(w.id);
        });
        this.bodyEl.appendChild(btn);
      }
    }
  }
}

export const TKINTER_PYTHON_SHIM = `
import sys as _sys
import types as _types

_tk_mod = _types.ModuleType("tkinter")
_tk_mb_mod = _types.ModuleType("tkinter.messagebox")

_tk_state = {
    "created": False,
    "title": "tk",
    "geometry": "360x260",
    "bg": "#f1f5f9",
    "widgets": [],
    "messages": []
}
_tk_widget_map = {}
_tk_next_id = 1

def _tk_reset():
    global _tk_next_id
    _tk_state["created"] = False
    _tk_state["title"] = "tk"
    _tk_state["geometry"] = "360x260"
    _tk_state["bg"] = "#f1f5f9"
    _tk_state["widgets"] = []
    _tk_state["messages"] = []
    _tk_widget_map.clear()
    _tk_next_id = 1

def _parse_font_size(font):
    if isinstance(font, (tuple, list)) and len(font) >= 2:
        try:
            return int(font[1])
        except Exception:
            return None
    return None

class Tk:
    def __init__(self):
        _tk_state["created"] = True

    def title(self, text="tk"):
        _tk_state["title"] = str(text)

    def geometry(self, spec="360x260"):
        _tk_state["geometry"] = str(spec)

    def config(self, **kwargs):
        if "bg" in kwargs:
            _tk_state["bg"] = str(kwargs["bg"])
        if "background" in kwargs:
            _tk_state["bg"] = str(kwargs["background"])

    configure = config

    def mainloop(self):
        pass

    def destroy(self):
        pass

class _Widget:
    def __init__(self, kind, master=None, **kwargs):
        global _tk_next_id
        self._id = _tk_next_id
        _tk_next_id += 1
        self._command = kwargs.get("command", None)
        self._record = {
            "id": self._id,
            "kind": kind,
            "text": str(kwargs.get("text", "")),
            "value": "",
            "fg": kwargs.get("fg", kwargs.get("foreground", "")),
            "bg": kwargs.get("bg", kwargs.get("background", "")),
            "fontSize": _parse_font_size(kwargs.get("font")),
            "packed": False
        }
        _tk_state["widgets"].append(self._record)
        _tk_widget_map[self._id] = self

    def pack(self, **kwargs):
        self._record["packed"] = True
        return self

    def grid(self, **kwargs):
        self._record["packed"] = True
        return self

    def place(self, **kwargs):
        self._record["packed"] = True
        return self

    def config(self, **kwargs):
        if "text" in kwargs:
            self._record["text"] = str(kwargs["text"])
        if "fg" in kwargs:
            self._record["fg"] = str(kwargs["fg"])
        if "bg" in kwargs:
            self._record["bg"] = str(kwargs["bg"])
        if "command" in kwargs:
            self._command = kwargs["command"]
        if "font" in kwargs:
            self._record["fontSize"] = _parse_font_size(kwargs["font"])

    configure = config

    def cget(self, key):
        return self._record.get(key, "")

class Label(_Widget):
    def __init__(self, master=None, **kwargs):
        super().__init__("Label", master, **kwargs)

class Button(_Widget):
    def __init__(self, master=None, **kwargs):
        cmd = kwargs.get("command", None)
        if cmd is not None and not callable(cmd):
            print("⚠️ Tkinter Tip: Pass the function name WITHOUT () to command= (e.g. command=my_func).")
        super().__init__("Button", master, **kwargs)

class Frame(_Widget):
    def __init__(self, master=None, **kwargs):
        super().__init__("Frame", master, **kwargs)

class Entry(_Widget):
    def __init__(self, master=None, **kwargs):
        super().__init__("Entry", master, **kwargs)

    def get(self):
        return self._record["value"]

    def delete(self, first, last=None):
        self._record["value"] = ""

    def insert(self, index, string):
        self._record["value"] = str(string)

def _showinfo(title="", message=""):
    _tk_state["messages"].append({"level": "info", "title": str(title), "message": str(message)})
    print(f"[Popup: {title}] {message}")

def _showerror(title="", message=""):
    _tk_state["messages"].append({"level": "error", "title": str(title), "message": str(message)})
    print(f"[Error Popup: {title}] {message}")

_tk_mb_mod.showinfo = _showinfo
_tk_mb_mod.showerror = _showerror
_tk_mb_mod.showwarning = _showinfo

def _tk_set_entry(widget_id, value):
    w = _tk_widget_map.get(int(widget_id))
    if w is not None:
        w._record["value"] = str(value)

def _tk_trigger(widget_id):
    w = _tk_widget_map.get(int(widget_id))
    if w is not None and callable(w._command):
        w._command()

_tk_mod.Tk = Tk
_tk_mod.Label = Label
_tk_mod.Button = Button
_tk_mod.Entry = Entry
_tk_mod.Frame = Frame
_tk_mod.END = "end"
_tk_mod.LEFT = "left"
_tk_mod.RIGHT = "right"
_tk_mod.TOP = "top"
_tk_mod.BOTTOM = "bottom"
_tk_mod.messagebox = _tk_mb_mod
_tk_mod._state = _tk_state
_tk_mod._reset = _tk_reset
_tk_mod._set_entry = _tk_set_entry
_tk_mod._trigger = _tk_trigger

_sys.modules["tkinter"] = _tk_mod
_sys.modules["tkinter.messagebox"] = _tk_mb_mod
`;
