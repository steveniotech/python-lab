// Pyodide In-Browser Python 3 Execution & Auto-Verification Engine
import { TURTLE_PYTHON_SHIM } from './turtle-shim.js';
import { TKINTER_PYTHON_SHIM } from './tkinter-preview.js';

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

const RUNNER_BOOTSTRAP_PY = `
import ast
import asyncio
import builtins
import io
import json
import os
import sys
import traceback

_iotech_js_input = None
_iotech_mock_inputs = None
_iotech_abort_flag = False
_iotech_loop_steps = 0
_iotech_max_steps = 80000

async def _iotech_input(prompt=""):
    global _iotech_abort_flag
    if _iotech_abort_flag:
        raise KeyboardInterrupt("Program stopped by user.")
    prompt_str = str(prompt) if prompt is not None else ""
    if _iotech_mock_inputs is not None:
        if len(_iotech_mock_inputs) == 0:
            raise EOFError("Your program asked for more input() values than expected during testing.")
        val = str(_iotech_mock_inputs.pop(0))
        if prompt_str:
            print(f"{prompt_str}{val}")
        else:
            print(val)
        return val
    if _iotech_js_input is not None:
        val = await _iotech_js_input(prompt_str)
        if val is None or _iotech_abort_flag:
            raise KeyboardInterrupt("Program stopped by user.")
        return str(val)
    return ""

async def _iotech_tick():
    global _iotech_loop_steps
    if _iotech_abort_flag:
        raise KeyboardInterrupt("Program stopped by user.")
    _iotech_loop_steps += 1
    if _iotech_loop_steps > _iotech_max_steps:
        raise RuntimeError("Infinite loop detected! Check your while loop condition or add a break statement.")
    if _iotech_loop_steps % 400 == 0:
        await asyncio.sleep(0)

def _iotech_tick_sync():
    global _iotech_loop_steps
    if _iotech_abort_flag:
        raise KeyboardInterrupt("Program stopped by user.")
    _iotech_loop_steps += 1
    if _iotech_loop_steps > _iotech_max_steps:
        raise RuntimeError("Infinite loop detected! Check your while loop condition or add a break statement.")

class _InputCallFinder(ast.NodeVisitor):
    def __init__(self):
        self.calls = set()
    def visit_Call(self, node):
        if isinstance(node.func, ast.Name):
            self.calls.add(node.func.id)
        self.generic_visit(node)

class _AsyncInputTransformer(ast.NodeTransformer):
    def __init__(self, async_funcs):
        self.async_funcs = async_funcs
        self.in_async = True  # top-level runs inside an async coroutine

    def visit_FunctionDef(self, node):
        is_async = node.name in self.async_funcs
        prev = self.in_async
        self.in_async = is_async
        node.body = [self.visit(stmt) for stmt in node.body]
        self.in_async = prev
        if is_async:
            new_node = ast.AsyncFunctionDef(
                name=node.name,
                args=node.args,
                body=node.body,
                decorator_list=node.decorator_list,
                returns=node.returns,
                type_comment=getattr(node, "type_comment", None),
            )
            return ast.copy_location(new_node, node)
        return node

    def visit_While(self, node):
        node.test = self.visit(node.test)
        node.body = [self.visit(s) for s in node.body]
        node.orelse = [self.visit(s) for s in node.orelse]
        if self.in_async:
            tick_stmt = ast.Expr(
                value=ast.Await(
                    value=ast.Call(func=ast.Name(id="_iotech_tick", ctx=ast.Load()), args=[], keywords=[])
                )
            )
        else:
            tick_stmt = ast.Expr(
                value=ast.Call(func=ast.Name(id="_iotech_tick_sync", ctx=ast.Load()), args=[], keywords=[])
            )
        ast.copy_location(tick_stmt, node)
        node.body.insert(0, tick_stmt)
        return node

    def visit_Call(self, node):
        self.generic_visit(node)
        if self.in_async and isinstance(node.func, ast.Name):
            if node.func.id == "input":
                new_call = ast.Call(
                    func=ast.Name(id="_iotech_input", ctx=ast.Load()),
                    args=node.args,
                    keywords=node.keywords
                )
                return ast.copy_location(ast.Await(value=new_call), node)
            if node.func.id in self.async_funcs:
                return ast.copy_location(ast.Await(value=node), node)
        return node

def _iotech_compile_async(source_code):
    tree = ast.parse(source_code, filename="main.py", mode="exec")

    # Find functions that directly or transitively call input()
    func_calls = {}
    for node in ast.walk(tree):
        if isinstance(node, ast.FunctionDef):
            finder = _InputCallFinder()
            for stmt in node.body:
                finder.visit(stmt)
            func_calls[node.name] = finder.calls

    async_funcs = set()
    changed = True
    while changed:
        changed = False
        for fname, calls in func_calls.items():
            if fname in async_funcs:
                continue
            if "input" in calls or any(c in async_funcs for c in calls):
                async_funcs.add(fname)
                changed = True

    transformer = _AsyncInputTransformer(async_funcs)
    new_tree = transformer.visit(tree)

    # Wrap top-level statements inside: async def __iotech_main__():
    # Collect all module-scope assigned names (recursing into if/for/while/with/try,
    # but NOT descending into def/async def/class/lambda local scopes).
    class _ModuleScopeCollector(ast.NodeVisitor):
        def __init__(self):
            self.names = set()
        def visit_FunctionDef(self, node):
            self.names.add(node.name)
        def visit_AsyncFunctionDef(self, node):
            self.names.add(node.name)
        def visit_ClassDef(self, node):
            self.names.add(node.name)
        def visit_Lambda(self, node):
            pass
        def visit_ListComp(self, node):
            pass
        def visit_SetComp(self, node):
            pass
        def visit_DictComp(self, node):
            pass
        def visit_GeneratorExp(self, node):
            pass
        def visit_Import(self, node):
            for alias in node.names:
                self.names.add(alias.asname or alias.name.split(".")[0])
        def visit_ImportFrom(self, node):
            for alias in node.names:
                if alias.name != "*":
                    self.names.add(alias.asname or alias.name)
        def visit_Name(self, node):
            if isinstance(node.ctx, ast.Store):
                self.names.add(node.id)
        def visit_ExceptHandler(self, node):
            if node.name:
                self.names.add(node.name)
            for stmt in node.body:
                self.visit(stmt)

    collector = _ModuleScopeCollector()
    for stmt in new_tree.body:
        collector.visit(stmt)
    assigned_names = collector.names

    wrapper_body = []
    if assigned_names:
        wrapper_body.append(ast.Global(names=sorted(assigned_names)))
    wrapper_body.extend(new_tree.body)
    if not new_tree.body:
        wrapper_body.append(ast.Pass())

    wrapper_fn = ast.AsyncFunctionDef(
        name="__iotech_main__",
        args=ast.arguments(posonlyargs=[], args=[], kwonlyargs=[], kw_defaults=[], defaults=[]),
        body=wrapper_body,
        decorator_list=[],
        returns=None,
    )
    mod = ast.Module(body=[wrapper_fn], type_ignores=[])
    ast.fix_missing_locations(mod)
    return compile(mod, "main.py", "exec")

class _StreamWriter:
    def __init__(self, callback, is_err=False):
        self.callback = callback
        self.is_err = is_err
        self.buffer = []
    def write(self, text):
        if text:
            self.buffer.append(text)
            if self.callback is not None:
                self.callback(text, self.is_err)
        return len(text)
    def flush(self):
        pass
    def getvalue(self):
        return "".join(self.buffer)

_last_user_ns = {}

async def _iotech_run_user_code(source_code, stdout_cb=None, mock_inputs=None, pre_files=None):
    global _iotech_mock_inputs, _iotech_abort_flag, _iotech_loop_steps, _last_user_ns
    _iotech_abort_flag = False
    _iotech_loop_steps = 0
    _iotech_mock_inputs = list(mock_inputs) if mock_inputs is not None else None

    if pre_files:
        for fname, content in pre_files.items():
            with open(fname, "w", encoding="utf-8") as _f:
                _f.write(str(content))

    import turtle as _tmod
    import tkinter as _tkmod
    _tmod._reset()
    _tkmod._reset()

    out_writer = _StreamWriter(stdout_cb, False)
    err_writer = _StreamWriter(stdout_cb, True)
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = out_writer, err_writer

    ns = {
        "__name__": "__main__",
        "_iotech_input": _iotech_input,
        "_iotech_tick": _iotech_tick,
        "_iotech_tick_sync": _iotech_tick_sync,
    }
    _last_user_ns = ns

    error_msg = None
    try:
        compiled = _iotech_compile_async(source_code)
        exec(compiled, ns)
        await ns["__iotech_main__"]()
    except KeyboardInterrupt as ki:
        error_msg = str(ki) or "Program stopped."
    except SyntaxError as se:
        line_info = f" (Line {se.lineno})" if se.lineno else ""
        error_msg = f"SyntaxError{line_info}: {se.msg}"
    except Exception as ex:
        tb_lines = traceback.format_exception(type(ex), ex, ex.__traceback__)
        # Filter internal runner frames for clean kid-friendly tracebacks
        clean = [l for l in tb_lines if "_iotech_" not in l and "<exec>" not in l]
        error_msg = "".join(clean[-3:]).strip() if clean else f"{type(ex).__name__}: {ex}"
    finally:
        sys.stdout, sys.stderr = old_out, old_err
        _iotech_mock_inputs = None

    vfiles = []
    try:
        for entry in sorted(os.listdir(".")):
            if os.path.isfile(entry) and not entry.startswith("."):
                vfiles.append(entry)
    except Exception:
        pass

    return json.dumps({
        "stdout": out_writer.getvalue(),
        "stderr": err_writer.getvalue(),
        "error": error_msg,
        "turtleCommands": _tmod._commands,
        "tkState": _tkmod._state,
        "vfiles": vfiles
    })

def _iotech_run_test_assertions(test_code):
    try:
        exec(test_code, _last_user_ns)
        return json.dumps({"ok": True, "message": ""})
    except AssertionError as ae:
        return json.dumps({"ok": False, "message": str(ae) or "Your code did not pass the check yet."})
    except Exception as ex:
        return json.dumps({"ok": False, "message": f"{type(ex).__name__}: {ex}"})

def _iotech_tk_trigger(widget_id, stdout_cb=None):
    import tkinter as _tkmod
    out_writer = _StreamWriter(stdout_cb, False)
    err_writer = _StreamWriter(stdout_cb, True)
    old_out, old_err = sys.stdout, sys.stderr
    sys.stdout, sys.stderr = out_writer, err_writer
    error_msg = None
    try:
        _tkmod._trigger(widget_id)
    except Exception as ex:
        error_msg = f"{type(ex).__name__}: {ex}"
    finally:
        sys.stdout, sys.stderr = old_out, old_err
    return json.dumps({
        "tkState": _tkmod._state,
        "error": error_msg
    })

def _iotech_tk_set_entry(widget_id, val):
    import tkinter as _tkmod
    _tkmod._set_entry(widget_id, val)
`;

export class PyodideRunner {
  constructor() {
    this.pyodide = null;
    this.ready = false;
    this.loadingPromise = null;
    this.isRunning = false;
    this._pendingInputResolve = null;
  }

  async init(onStatus) {
    if (this.ready) return;
    if (this.loadingPromise) return this.loadingPromise;

    this.loadingPromise = (async () => {
      try {
        onStatus?.('loading', 'Loading Python 3…');
        // Wait briefly if defer script is still loading
        let retries = 0;
        while (typeof window.loadPyodide !== 'function' && retries < 80) {
          await new Promise((r) => setTimeout(r, 100));
          retries++;
        }
        if (typeof window.loadPyodide !== 'function') {
          throw new Error('Pyodide CDN failed to load. Check internet connection.');
        }

        this.pyodide = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
        await this.pyodide.runPythonAsync(TURTLE_PYTHON_SHIM);
        await this.pyodide.runPythonAsync(TKINTER_PYTHON_SHIM);
        await this.pyodide.runPythonAsync(RUNNER_BOOTSTRAP_PY);

        this.ready = true;
        onStatus?.('ready', 'Python 3 Ready');
      } catch (err) {
        onStatus?.('error', 'Python Load Failed');
        console.error('Pyodide init error:', err);
        throw err;
      }
    })();

    return this.loadingPromise;
  }

  stop() {
    if (!this.pyodide) return;
    this.pyodide.globals.set('_iotech_abort_flag', true);
    if (this._pendingInputResolve) {
      this._pendingInputResolve(null);
      this._pendingInputResolve = null;
    }
  }

  async runCode(code, { onOutput, onInputRequest, mockInputs = null, preFiles = null } = {}) {
    if (!this.ready) {
      await this.init();
    }

    this.isRunning = true;

    const jsInputHandler = (promptText) =>
      new Promise((resolve) => {
        this._pendingInputResolve = resolve;
        onInputRequest(promptText, (answer) => {
          this._pendingInputResolve = null;
          resolve(answer);
        });
      });

    this.pyodide.globals.set('_iotech_js_input', jsInputHandler);
    this.pyodide.globals.set('_js_src', code);
    this.pyodide.globals.set('_js_stdout_cb', onOutput || null);
    this.pyodide.globals.set('_js_mock_inputs', mockInputs ? this.pyodide.toPy(mockInputs) : null);
    this.pyodide.globals.set('_js_pre_files', preFiles ? this.pyodide.toPy(preFiles) : null);

    try {
      const rawJson = await this.pyodide.runPythonAsync(
        'await _iotech_run_user_code(_js_src, _js_stdout_cb, _js_mock_inputs, _js_pre_files)'
      );
      return JSON.parse(rawJson);
    } finally {
      this.isRunning = false;
      this._pendingInputResolve = null;
    }
  }

  async verifyChallenge(code, checkConfig) {
    if (!checkConfig) {
      return { passed: true, message: 'Great job! Challenge completed!' };
    }

    // 1. Static code pattern checks (ensures students practice the target concept)
    if (Array.isArray(checkConfig.requireCodePatterns)) {
      for (const rule of checkConfig.requireCodePatterns) {
        const regex = new RegExp(rule.pattern, 'm');
        if (!regex.test(code)) {
          return { passed: false, message: rule.message };
        }
      }
    }

    // 2. Execute student code cleanly with mock inputs & optional pre-files
    const runRes = await this.runCode(code, {
      mockInputs: checkConfig.mockInputs || null,
      preFiles: checkConfig.preFiles || null,
    });

    if (runRes.error) {
      return {
        passed: false,
        message: `Your code ran into an error: ${runRes.error}`,
        runRes,
      };
    }

    // 3. Output checks
    const stdout = runRes.stdout || '';
    if (checkConfig.minLines) {
      const nonEmptyLines = stdout.trim().split('\n').filter((l) => l.trim().length > 0);
      if (nonEmptyLines.length < checkConfig.minLines) {
        return {
          passed: false,
          message: `Expected at least ${checkConfig.minLines} lines of output, but got ${nonEmptyLines.length}.`,
          runRes,
        };
      }
    }

    if (Array.isArray(checkConfig.stdoutContains)) {
      const lowerOut = stdout.toLowerCase();
      for (const expected of checkConfig.stdoutContains) {
        if (!lowerOut.includes(String(expected).toLowerCase())) {
          return {
            passed: false,
            message: `Expected your output to include "${expected}". Check your print() statement!`,
            runRes,
          };
        }
      }
    }

    // 4. Turtle drawing check
    if (checkConfig.minTurtleLines) {
      const drawn = (runRes.turtleCommands || []).filter((c) => c.type === 'line' && c.penDown);
      if (drawn.length < checkConfig.minTurtleLines) {
        return {
          passed: false,
          message: `Your turtle drew ${drawn.length} line(s), but this mission needs at least ${checkConfig.minTurtleLines} drawn segments!`,
          runRes,
        };
      }
    }

    // 5. Tkinter widget check
    if (Array.isArray(checkConfig.requireTkWidgets)) {
      const widgets = (runRes.tkState?.widgets || []).filter((w) => w.packed);
      const kinds = widgets.map((w) => w.kind);
      for (const reqKind of checkConfig.requireTkWidgets) {
        if (!kinds.includes(reqKind)) {
          return {
            passed: false,
            message: `Make sure you create and .pack() a Tkinter ${reqKind} widget!`,
            runRes,
          };
        }
      }
    }

    // 6. Custom Python assertion tests in student's namespace
    if (checkConfig.testCode) {
      this.pyodide.globals.set('_js_test_code', checkConfig.testCode);
      const testRaw = await this.pyodide.runPythonAsync('_iotech_run_test_assertions(_js_test_code)');
      const testRes = JSON.parse(testRaw);
      if (!testRes.ok) {
        return {
          passed: false,
          message: testRes.message,
          runRes,
        };
      }
    }

    return {
      passed: true,
      message: checkConfig.successMessage || 'Awesome work! All automated checks passed! 🎉',
      runRes,
    };
  }

  setTkEntry(widgetId, value) {
    if (!this.ready) return;
    this.pyodide.globals.set('_tk_wid', widgetId);
    this.pyodide.globals.set('_tk_val', value);
    this.pyodide.runPython('_iotech_tk_set_entry(_tk_wid, _tk_val)');
  }

  triggerTkButton(widgetId, onOutput) {
    if (!this.ready) return null;
    this.pyodide.globals.set('_tk_wid', widgetId);
    this.pyodide.globals.set('_js_stdout_cb', onOutput || null);
    const raw = this.pyodide.runPython('_iotech_tk_trigger(_tk_wid, _js_stdout_cb)');
    return JSON.parse(raw);
  }
}
