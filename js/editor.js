// CodeMirror 5 Editor Wrapper with Textarea Fallback

export class CodeEditor {
  constructor(textareaEl, { onChange, onRunShortcut } = {}) {
    this.textareaEl = textareaEl;
    this.cm = null;
    this.onChange = onChange;
    this.onRunShortcut = onRunShortcut;
    this._suppressChange = false;
  }

  init() {
    if (typeof window.CodeMirror === 'function') {
      this.cm = window.CodeMirror.fromTextArea(this.textareaEl, {
        mode: { name: 'python', version: 3, singleLineStringErrors: false },
        theme: 'dracula',
        lineNumbers: true,
        indentUnit: 4,
        tabSize: 4,
        indentWithTabs: false,
        autoCloseBrackets: true,
        matchBrackets: true,
        lineWrapping: false,
        extraKeys: {
          Tab: (cm) => {
            if (cm.somethingSelected()) {
              cm.indentSelection('add');
            } else {
              cm.replaceSelection('    ', 'end');
            }
          },
          'Ctrl-Enter': () => this.onRunShortcut?.(),
          'Cmd-Enter': () => this.onRunShortcut?.(),
        },
      });

      this.cm.on('change', () => {
        if (!this._suppressChange) {
          this.onChange?.(this.getValue());
        }
      });
    } else {
      // Graceful fallback if CDN is unavailable
      this.textareaEl.addEventListener('input', () => {
        if (!this._suppressChange) {
          this.onChange?.(this.getValue());
        }
      });
      this.textareaEl.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          const start = this.textareaEl.selectionStart;
          const end = this.textareaEl.selectionEnd;
          this.textareaEl.value =
            this.textareaEl.value.substring(0, start) + '    ' + this.textareaEl.value.substring(end);
          this.textareaEl.selectionStart = this.textareaEl.selectionEnd = start + 4;
          this.onChange?.(this.getValue());
        } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          this.onRunShortcut?.();
        }
      });
    }
  }

  getValue() {
    return this.cm ? this.cm.getValue() : this.textareaEl.value;
  }

  setValue(code) {
    this._suppressChange = true;
    const text = code ?? '';
    if (this.cm) {
      this.cm.setValue(text);
      setTimeout(() => this.cm.refresh(), 10);
    } else {
      this.textareaEl.value = text;
    }
    this._suppressChange = false;
  }

  refresh() {
    if (this.cm) this.cm.refresh();
  }
}
