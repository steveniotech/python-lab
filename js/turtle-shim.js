// HTML5 Canvas Turtle Graphics Renderer & Python Module Shim

export class TurtleCanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.commands = [];
    this.animTimer = null;
    this.bgColor = '#ffffff';
    this.reset();
  }

  reset() {
    if (this.animTimer) {
      cancelAnimationFrame(this.animTimer);
      this.animTimer = null;
    }
    this.commands = [];
    this.bgColor = '#ffffff';
    this._clearCanvas();
  }

  _clearCanvas() {
    const { ctx, canvas } = this;
    ctx.save();
    ctx.fillStyle = this.bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Draw faint coordinate crosshairs for learning
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();
    ctx.restore();
  }

  _toCanvasX(x) {
    return this.canvas.width / 2 + x;
  }

  _toCanvasY(y) {
    return this.canvas.height / 2 - y;
  }

  renderCommands(commands, animate = true) {
    if (this.animTimer) {
      cancelAnimationFrame(this.animTimer);
      this.animTimer = null;
    }
    this.commands = commands || [];
    this.bgColor = '#ffffff';

    // Apply initial bgcolor if present
    for (const cmd of this.commands) {
      if (cmd.type === 'bgcolor') {
        this.bgColor = cmd.color;
        break;
      }
    }

    if (!animate || this.commands.length === 0) {
      this._drawUpTo(this.commands.length);
      return;
    }

    let index = 0;
    const stepPerFrame = Math.max(1, Math.ceil(this.commands.length / 90));

    const tick = () => {
      index = Math.min(this.commands.length, index + stepPerFrame);
      this._drawUpTo(index);
      if (index < this.commands.length) {
        this.animTimer = requestAnimationFrame(tick);
      } else {
        this.animTimer = null;
      }
    };
    this.animTimer = requestAnimationFrame(tick);
  }

  _drawUpTo(count) {
    const { ctx } = this;
    this._clearCanvas();

    let turtlePos = { x: 0, y: 0, angle: 0, visible: true, color: '#16a34a' };
    let fillPoints = null;
    let fillColor = '#3b82f6';

    for (let i = 0; i < count; i++) {
      const cmd = this.commands[i];
      if (cmd.type === 'bgcolor') {
        this.bgColor = cmd.color;
        this._clearCanvas();
      } else if (cmd.type === 'line') {
        if (cmd.penDown) {
          ctx.save();
          ctx.strokeStyle = cmd.color || '#1e293b';
          ctx.lineWidth = cmd.width || 2;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(this._toCanvasX(cmd.x1), this._toCanvasY(cmd.y1));
          ctx.lineTo(this._toCanvasX(cmd.x2), this._toCanvasY(cmd.y2));
          ctx.stroke();
          ctx.restore();
        }
        if (fillPoints) {
          fillPoints.push({ x: cmd.x2, y: cmd.y2 });
        }
        turtlePos.x = cmd.x2;
        turtlePos.y = cmd.y2;
        turtlePos.angle = cmd.angle;
        turtlePos.color = cmd.color || turtlePos.color;
      } else if (cmd.type === 'dot') {
        ctx.save();
        ctx.fillStyle = cmd.color || '#1e293b';
        ctx.beginPath();
        ctx.arc(this._toCanvasX(cmd.x), this._toCanvasY(cmd.y), (cmd.size || 6) / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (cmd.type === 'turn') {
        turtlePos.angle = cmd.angle;
      } else if (cmd.type === 'begin_fill') {
        fillPoints = [{ x: turtlePos.x, y: turtlePos.y }];
        fillColor = cmd.color || '#3b82f6';
      } else if (cmd.type === 'end_fill') {
        if (fillPoints && fillPoints.length > 2) {
          ctx.save();
          ctx.fillStyle = fillColor;
          ctx.beginPath();
          ctx.moveTo(this._toCanvasX(fillPoints[0].x), this._toCanvasY(fillPoints[0].y));
          for (let j = 1; j < fillPoints.length; j++) {
            ctx.lineTo(this._toCanvasX(fillPoints[j].x), this._toCanvasY(fillPoints[j].y));
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
        fillPoints = null;
      } else if (cmd.type === 'visibility') {
        turtlePos.visible = cmd.visible;
      }
    }

    if (turtlePos.visible) {
      this._drawTurtleIcon(turtlePos.x, turtlePos.y, turtlePos.angle, turtlePos.color);
    }
  }

  _drawTurtleIcon(x, y, angleDeg, color) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(this._toCanvasX(x), this._toCanvasY(y));
    ctx.rotate((-angleDeg * Math.PI) / 180);
    ctx.fillStyle = color || '#16a34a';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(-7, -6);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-7, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

export const TURTLE_PYTHON_SHIM = `
import math as _math
import sys as _sys
import types as _types

_turtle_mod = _types.ModuleType("turtle")
_turtle_commands = []

def _reset_turtle_commands():
    _turtle_commands.clear()

class _Screen:
    def bgcolor(self, color="white"):
        _turtle_commands.append({"type": "bgcolor", "color": str(color)})
    def title(self, text=""):
        pass
    def setup(self, width=520, height=320):
        pass
    def exitonclick(self):
        pass
    def mainloop(self):
        pass

class Turtle:
    def __init__(self):
        self._x = 0.0
        self._y = 0.0
        self._angle = 0.0
        self._pen = True
        self._pencolor = "#1e293b"
        self._fillcolor = "#3b82f6"
        self._width = 2
        self._visible = True
        self._speed = 6

    def forward(self, dist):
        rad = _math.radians(self._angle)
        nx = self._x + dist * _math.cos(rad)
        ny = self._y + dist * _math.sin(rad)
        _turtle_commands.append({
            "type": "line",
            "x1": self._x, "y1": self._y,
            "x2": nx, "y2": ny,
            "penDown": self._pen,
            "color": self._pencolor,
            "width": self._width,
            "angle": self._angle
        })
        self._x, self._y = nx, ny

    fd = forward

    def backward(self, dist):
        self.forward(-dist)

    bk = backward
    back = backward

    def right(self, deg):
        self._angle = (self._angle - deg) % 360
        _turtle_commands.append({"type": "turn", "angle": self._angle})

    rt = right

    def left(self, deg):
        self._angle = (self._angle + deg) % 360
        _turtle_commands.append({"type": "turn", "angle": self._angle})

    lt = left

    def penup(self):
        self._pen = False

    pu = penup
    up = penup

    def pendown(self):
        self._pen = True

    pd = pendown
    down = pendown

    def goto(self, x, y=None):
        if y is None and isinstance(x, (tuple, list)):
            x, y = x[0], x[1]
        _turtle_commands.append({
            "type": "line",
            "x1": self._x, "y1": self._y,
            "x2": float(x), "y2": float(y),
            "penDown": self._pen,
            "color": self._pencolor,
            "width": self._width,
            "angle": self._angle
        })
        self._x, self._y = float(x), float(y)

    setpos = goto
    setposition = goto

    def home(self):
        self.goto(0, 0)
        self._angle = 0.0

    def color(self, pen_color, fill_color=None):
        self._pencolor = str(pen_color)
        self._fillcolor = str(fill_color if fill_color is not None else pen_color)

    def pencolor(self, c):
        self._pencolor = str(c)

    def fillcolor(self, c):
        self._fillcolor = str(c)

    def begin_fill(self):
        _turtle_commands.append({"type": "begin_fill", "color": self._fillcolor})

    def end_fill(self):
        _turtle_commands.append({"type": "end_fill"})

    def pensize(self, w):
        self._width = float(w)

    width = pensize

    def speed(self, s=6):
        self._speed = s

    def dot(self, size=6, color=None):
        _turtle_commands.append({
            "type": "dot",
            "x": self._x, "y": self._y,
            "size": size,
            "color": str(color or self._pencolor)
        })

    def circle(self, radius, extent=360, steps=36):
        steps = max(12, int(steps))
        step_angle = extent / steps
        step_len = 2 * _math.pi * abs(radius) * (abs(extent) / 360.0) / steps
        sign = 1 if radius >= 0 else -1
        for _ in range(steps):
            self.forward(step_len)
            self.left(sign * step_angle)

    def hideturtle(self):
        self._visible = False
        _turtle_commands.append({"type": "visibility", "visible": False})

    ht = hideturtle

    def showturtle(self):
        self._visible = True
        _turtle_commands.append({"type": "visibility", "visible": True})

    st = showturtle

    def shape(self, name="turtle"):
        pass

    def heading(self):
        return self._angle

    def pos(self):
        return (round(self._x, 2), round(self._y, 2))

_default_turtle = None
_default_screen = _Screen()

def _get_default():
    global _default_turtle
    if _default_turtle is None:
        _default_turtle = Turtle()
    return _default_turtle

def _reset_default_turtle():
    global _default_turtle
    _default_turtle = None
    _turtle_commands.clear()

def Screen():
    return _default_screen

def done():
    pass

def mainloop():
    pass

def bgcolor(c="white"):
    _default_screen.bgcolor(c)

for _fname in [
    "forward", "fd", "backward", "bk", "back", "right", "rt", "left", "lt",
    "penup", "pu", "up", "pendown", "pd", "down", "goto", "setpos", "home",
    "color", "pencolor", "fillcolor", "begin_fill", "end_fill",
    "pensize", "width", "speed", "dot", "circle", "hideturtle", "ht",
    "showturtle", "st", "shape", "heading", "pos"
]:
    def _make_fn(name):
        def _wrapper(*args, **kwargs):
            return getattr(_get_default(), name)(*args, **kwargs)
        return _wrapper
    setattr(_turtle_mod, _fname, _make_fn(_fname))

_turtle_mod.Turtle = Turtle
_turtle_mod.Screen = Screen
_turtle_mod.done = done
_turtle_mod.mainloop = mainloop
_turtle_mod.bgcolor = bgcolor
_turtle_mod._commands = _turtle_commands
_turtle_mod._reset = _reset_default_turtle

_sys.modules["turtle"] = _turtle_mod
`;
