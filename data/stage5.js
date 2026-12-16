// Stage 5: Object-Oriented Programming, GUI Apps & Sorting Capstone (Lessons 25-30)

export const STAGE_5_LESSONS = [
  {
    id: 25,
    stage: 5,
    title: 'OOP Part 1 — Blueprints & Objects',
    shortTitle: 'OOP: Classes & Objects',
    tagline: 'Design reusable blueprints with class, __init__, attributes, and methods!',
    isProject: false,
    learn: {
      analogyTitle: 'A Cookie Cutter & Fresh Cookies',
      analogyText:
        'A <strong>Class</strong> is like a blueprint or cookie cutter (e.g., <code>class Robot:</code>). Each <strong>Object</strong> you stamp out from it (<code>r1 = Robot("Bolt")</code>, <code>r2 = Robot("Spark")</code>) is its own real robot with its own name, battery level, and abilities!',
      explanation: [
        '<strong>Object-Oriented Programming (OOP)</strong> groups data (<strong>attributes</strong>) and actions (<strong>methods</strong>) together inside one neat object.',
        '<code>def __init__(self, ...):</code> is the special constructor that runs automatically whenever a new object is created.',
        '<code>self</code> simply means "<em>this specific object</em>" (so Bolt\'s battery is separate from Spark\'s battery!).'
      ],
      syntaxLabel: 'Creating a Class with Attributes & Methods',
      syntaxCode: `class Hero:
    def __init__(self, name, hp):
        self.name = name      # Attribute
        self.hp = hp          # Attribute

    def heal(self, amount):   # Method
        self.hp += amount
        print(f"💚 {self.name} healed! HP is now {self.hp}")

h1 = Hero("Aria", 80)
h1.heal(20)`,
      takeaways: [
        'Class names start with a Capital letter (<code>class Hero:</code>).',
        'Every method inside a class takes <code>self</code> as its first parameter.',
        'You can create as many independent objects as you want from ONE class blueprint!'
      ]
    },
    explore: {
      intro:
        'Run this Virtual Pet Class Lab! Watch two separate pets created from the same <code>Pet</code> blueprint keep track of their own energy.',
      starterCode: `class Pet:
    def __init__(self, name, species):
        self.name = name
        self.species = species
        self.energy = 50

    def play(self):
        self.energy -= 15
        print(f"🎾 {self.name} the {self.species} played! Energy: {self.energy}")

    def eat(self, snack):
        self.energy += 25
        print(f"🍎 {self.name} ate {snack}! Energy: {self.energy}")

p1 = Pet("Mochi", "Corgi")
p2 = Pet("Luna", "Cat")

p1.play()
p1.eat("kibble")
p2.play()
`,
      tryIdeas: [
        'Create a third pet <code>p3 = Pet("Draco", "Baby Dragon")</code> and call <code>p3.eat("marshmallows")</code>.',
        'Add a <code>status(self)</code> method that prints the pet\'s name and energy!'
      ]
    },
    practice: {
      title: 'Build a Robot Class Blueprint',
      instructions:
        'Create a class named <code>Robot</code> with <code>name</code> and <code>battery</code> attributes and a <code>charge(amount)</code> method!',
      requirements: [
        'Define <code>class Robot:</code> with <code>def __init__(self, name, battery=50):</code> setting <code>self.name</code> and <code>self.battery</code>',
        'Add a method <code>def charge(self, amount):</code> that adds <code>amount</code> to <code>self.battery</code> (capped at <code>100</code> max using <code>min(100, self.battery + amount)</code>)',
        'Create an object <code>bot = Robot("Bolt", 40)</code>, call <code>bot.charge(30)</code>, and print <code>bot.name</code> and <code>bot.battery</code>'
      ],
      starterCode: `# Design your Robot class below:
class Robot:
    def __init__(self, name, battery=50):
        pass

    def charge(self, amount):
        pass

bot = Robot("Bolt", 40)
bot.charge(30)
print(f"{bot.name} battery: {bot.battery}%")
`,
      hints: [
        'Inside <code>__init__</code>: <code>self.name = name</code> and <code>self.battery = battery</code>.',
        'Inside <code>charge</code>: <code>self.battery = min(100, self.battery + amount)</code>.'
      ],
      solution: `class Robot:
    def __init__(self, name, battery=50):
        self.name = name
        self.battery = battery

    def charge(self, amount):
        self.battery = min(100, self.battery + amount)

bot = Robot("Bolt", 40)
bot.charge(30)
print(f"{bot.name} battery: {bot.battery}%")`,
      check: {
        requireCodePatterns: [
          { pattern: 'class\\s+Robot', message: 'Define a class named Robot!' },
          { pattern: 'def\\s+__init__', message: 'Include an __init__ constructor method.' }
        ],
        testCode: `
r = Robot("Spark", 40)
assert r.name == "Spark" and r.battery == 40
r.charge(30)
assert r.battery == 70, f"Expected battery 70, got {r.battery}"
r.charge(99)
assert r.battery == 100, f"Battery should cap at 100, got {r.battery}"
`,
        successMessage: '🤖 Blueprint complete! You just unlocked Object-Oriented Programming!'
      }
    },
    quiz: [
      {
        question: 'When does the __init__ method run?',
        options: [
          'Automatically whenever you create a new object from the class.',
          'Only when the program crashes.',
          'Only when you delete an object.',
          'It never runs automatically.'
        ],
        correctIndex: 0,
        explanation: '__init__ is the constructor that initializes every newly created object.'
      },
      {
        question: 'What does `self` represent inside a class method?',
        options: [
          'The Python interpreter.',
          'The specific object whose method is currently being called.',
          'A random number.',
          'All files on the computer.'
        ],
        correctIndex: 1,
        explanation: 'self refers to the current object instance so each object keeps its own attributes!'
      }
    ]
  },

  {
    id: 26,
    stage: 5,
    title: 'OOP Part 2 — Object Interactions',
    shortTitle: 'OOP: Object Interactions',
    tagline: 'Make objects interact with each other and manage teams of objects inside lists!',
    isProject: false,
    learn: {
      analogyTitle: 'A Squad of Heroes Battling Together',
      analogyText:
        'Real games don\'t just have ONE hero—they have whole lists of heroes, enemies, or bank accounts interacting! A method on Hero A can take Hero B as a parameter (<code>hero1.attack(enemy)</code>) and change Hero B\'s HP directly!',
      explanation: [
        'Objects can be stored right inside Python lists: <code>party = [Hero("Aria", 100, 20), Hero("Kai", 120, 15)]</code>.',
        'Objects can also interact with other objects by passing one object into another object\'s method: <code>aria.attack(goblin)</code> reduces <code>goblin.hp</code>!',
        'Combine loops + lists of objects to display team rosters, simulate turn-based battles, or transfer money between BankAccount objects!'
      ],
      syntaxLabel: 'Object-to-Object Interaction & Lists of Objects',
      syntaxCode: `class Fighter:
    def __init__(self, name, hp, power):
        self.name = name
        self.hp = hp
        self.power = power

    def attack(self, target):
        target.hp = max(0, target.hp - self.power)
        print(f"⚔️ {self.name} hit {target.name} for {self.power}! ({target.name} HP: {target.hp})")`,
      takeaways: [
        'You can pass one object (like <code>target</code>) as an argument to another object\'s method.',
        'Store multiple objects in a list and loop over them: <code>for hero in team:</code>.',
        'Use <code>max(0, hp - dmg)</code> so health never drops below 0!'
      ]
    },
    explore: {
      intro:
        'Run this Mini Boss Arena! Watch a team of two Hero objects team up against a Dragon Boss object in a list-powered battle loop.',
      starterCode: `class Fighter:
    def __init__(self, name, hp, power):
        self.name = name
        self.hp = hp
        self.power = power

    def is_alive(self):
        return self.hp > 0

    def attack(self, target):
        target.hp = max(0, target.hp - self.power)
        print(f"⚔️ {self.name} hits {target.name} for {self.power} dmg! ({target.name} HP: {target.hp})")

team = [Fighter("Aria", 80, 22), Fighter("Kai", 95, 18)]
boss = Fighter("Byte Dragon", 75, 20)

round_num = 1
while boss.is_alive() and any(h.is_alive() for h in team):
    print(f"\\n--- Round {round_num} ---")
    for hero in team:
        if hero.is_alive() and boss.is_alive():
            hero.attack(boss)
    if boss.is_alive():
        boss.attack(team[0])
    round_num += 1

print("\\n🏆 Victory!" if not boss.is_alive() else "\\n💀 The Dragon prevailed!")
`,
      tryIdeas: [
        'Add a 3rd hero <code>Fighter("Nova", 70, 25)</code> to <code>team</code>!',
        'Increase the Dragon\'s HP to <code>140</code> to make it a closer fight.'
      ]
    },
    practice: {
      title: 'BankAccount Transfer System',
      instructions:
        'Build a <code>BankAccount</code> class where one account can <code>transfer(amount, other_account)</code> money to another account, and compute total money across a list of accounts!',
      requirements: [
        'Define <code>class BankAccount:</code> with <code>__init__(self, owner, balance)</code>',
        'Add <code>transfer(self, amount, other)</code>: if <code>self.balance >= amount</code>, subtract <code>amount</code> from <code>self.balance</code>, add <code>amount</code> to <code>other.balance</code>, and return <code>True</code>; otherwise return <code>False</code>',
        'Create a list <code>accounts = [BankAccount("Mia", 100), BankAccount("Leo", 50)]</code> and transfer <code>30</code> from Mia to Leo'
      ],
      starterCode: `class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def transfer(self, amount, other):
        # If enough balance, move money to other and return True; else False
        pass

accounts = [BankAccount("Mia", 100), BankAccount("Leo", 50)]
accounts[0].transfer(30, accounts[1])

for acc in accounts:
    print(f"{acc.owner}: \${acc.balance}")
`,
      hints: [
        'Inside <code>transfer(self, amount, other)</code>: check <code>if self.balance >= amount:</code>.',
        'Update both objects: <code>self.balance -= amount</code> and <code>other.balance += amount</code>, then <code>return True</code> (else <code>return False</code>).'
      ],
      solution: `class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.balance = balance

    def transfer(self, amount, other):
        if self.balance >= amount:
            self.balance -= amount
            other.balance += amount
            return True
        return False

accounts = [BankAccount("Mia", 100), BankAccount("Leo", 50)]
accounts[0].transfer(30, accounts[1])

for acc in accounts:
    print(f"{acc.owner}: \${acc.balance}")`,
      check: {
        testCode: `
a1 = BankAccount("A", 100)
a2 = BankAccount("B", 20)
assert a1.transfer(40, a2) is True
assert a1.balance == 60 and a2.balance == 60
assert a1.transfer(500, a2) is False
assert a1.balance == 60 and a2.balance == 60
`,
        successMessage: '💳 Smooth object interaction! Your BankAccount objects transfer funds safely!'
      }
    },
    quiz: [
      {
        question: 'In `hero.attack(monster)`, what is `monster` inside `def attack(self, target):`?',
        options: [
          'self',
          'target',
          'A string',
          'A global error'
        ],
        correctIndex: 1,
        explanation: 'hero becomes `self`, and the passed-in object monster becomes `target`!'
      },
      {
        question: 'Can you store custom objects inside a Python list?',
        options: [
          'No, lists only hold numbers and strings.',
          'Yes! You can store objects in lists and loop through them like any other data.',
          'Only if there are fewer than 3 objects.',
          'Only in Python 2.'
        ],
        correctIndex: 1,
        explanation: 'Lists can hold any Python object—making it easy to manage squads, inventories, and enemies!'
      }
    ]
  },

  {
    id: 27,
    stage: 5,
    title: 'Beyond the Terminal — Intro to Tkinter GUI',
    shortTitle: 'Intro to Tkinter GUI',
    tagline: 'Step out of the text terminal and design clickable desktop windows with Tk(), Label, and Button!',
    isProject: false,
    visualMode: 'tkinter',
    labBadge: '🪟 Live GUI Simulator + VSCode Lab',
    learn: {
      analogyTitle: 'Decorating an Empty Picture Frame',
      analogyText:
        'A <strong>GUI</strong> (Graphical User Interface) is any app with windows, text labels, and clickable buttons! Creating a <code>Tk()</code> window is like hanging an empty picture frame on the wall—then you place widgets (<code>Label</code>, <code>Button</code>) inside and stick them on with <code>.pack()</code>!',
      explanation: [
        '<strong>Tkinter</strong> is Python\'s built-in desktop GUI toolkit—no pip installs required when running Python locally in VSCode!',
        'Every Tkinter app follows 4 clean steps:',
        '1. <code>window = tk.Tk()</code> — Create the main window.<br/>2. Set <code>window.title(...)</code> and <code>window.geometry("360x240")</code>.<br/>3. Create widgets like <code>tk.Label(window, text="...")</code> and <code>tk.Button(window, text="...", command=my_func)</code>, and call <code>.pack()</code> on each.<br/>4. Finish with <code>window.mainloop()</code> so the window stays open listening for clicks!'
      ],
      syntaxLabel: 'Your First Tkinter Desktop Window',
      syntaxCode: `import tkinter as tk

window = tk.Tk()
window.title("io Tech Center App")
window.geometry("350x220")

def say_hello():
    title_lbl.config(text="🎉 You clicked the button!")

title_lbl = tk.Label(window, text="Welcome to Tkinter!", font=("Arial", 16))
title_lbl.pack(pady=12)

btn = tk.Button(window, text="Click Me!", command=say_hello)
btn.pack(pady=8)

window.mainloop()`,
      localLabNote:
        '<strong>🪟 Live Simulator + VSCode Local Lab:</strong> Click <strong>▶ Run Code</strong> to launch a live clickable Tkinter preview right in your browser! Want to run it as a real Mac/Windows desktop window? Click <strong>📋 Copy</strong>, paste into VSCode as <code>app.py</code>, and run <code>python3 app.py</code>!',
      proTip:
        '<strong>⚠️ #1 Tkinter Gotcha — NO Parentheses on <code>command=</code>!</strong><br/>' +
        'Write <code>command=say_hello</code> (just the function\'s name). If you accidentally write <code>command=say_hello()</code>, Python calls it <em>immediately</em> while building the button instead of waiting for a click!',
      takeaways: [
        '<strong>Pass the function name WITHOUT parentheses (<code>command=my_func</code>)</strong>, otherwise it runs immediately instead of waiting for a click!',
        'Don\'t forget to call <code>.pack()</code> on every widget—otherwise it stays invisible!',
        '<code>label.config(text="New text")</code> updates a Label live after the window opens.'
      ]
    },
    explore: {
      intro:
        'Run this Click Counter Desktop App and click the blue button inside the live Tkinter Preview window to watch your Python callback update the label!',
      starterCode: `import tkinter as tk

window = tk.Tk()
window.title("⚡ Click Counter App")
window.geometry("340x220")

clicks = 0

def add_click():
    global clicks
    clicks += 1
    counter_lbl.config(text=f"Clicks: {clicks}")
    print(f"Button clicked! Total = {clicks}")

header = tk.Label(window, text="Tap the button to power up!", font=("Arial", 14))
header.pack(pady=8)

counter_lbl = tk.Label(window, text="Clicks: 0", font=("Arial", 20), fg="#2563eb")
counter_lbl.pack(pady=10)

tap_btn = tk.Button(window, text="⚡ Tap Me!", command=add_click)
tap_btn.pack(pady=8)

window.mainloop()
`,
      tryIdeas: [
        'Click the <strong>⚡ Tap Me!</strong> button inside the preview window several times!',
        'Add a second button <code>Reset</code> that sets <code>clicks = 0</code> and updates <code>counter_lbl</code>!'
      ]
    },
    practice: {
      title: 'Build a Mood Switcher Window',
      instructions:
        'Create a Tkinter app with a window title, a <code>Label</code>, and a <code>Button</code> that updates the Label when clicked!',
      requirements: [
        'Import <code>tkinter as tk</code> and create <code>window = tk.Tk()</code> with a <code>window.title(...)</code>',
        'Create a <code>Label</code> named <code>msg_label</code> and call <code>.pack()</code> on it',
        'Define a function <code>change_mood()</code> that calls <code>msg_label.config(text="🚀 Coding Mode Activated!")</code>',
        'Create a <code>Button</code> connected to <code>command=change_mood</code> and call <code>.pack()</code> on it',
        'End with <code>window.mainloop()</code>'
      ],
      starterCode: `import tkinter as tk

window = tk.Tk()
window.title("Mood Switcher")
window.geometry("320x200")

# 1. Create msg_label and pack it


# 2. Define change_mood() to update msg_label


# 3. Create a Button with command=change_mood and pack it


window.mainloop()
`,
      hints: [
        'Create the label: <code>msg_label = tk.Label(window, text="Ready...")</code> then <code>msg_label.pack()</code>.',
        'Create the button: <code>btn = tk.Button(window, text="Switch Mood", command=change_mood)</code> then <code>btn.pack()</code>.'
      ],
      solution: `import tkinter as tk

window = tk.Tk()
window.title("Mood Switcher")
window.geometry("320x200")

msg_label = tk.Label(window, text="Ready to code!", font=("Arial", 16))
msg_label.pack(pady=10)

def change_mood():
    msg_label.config(text="🚀 Coding Mode Activated!")

btn = tk.Button(window, text="Activate!", command=change_mood)
btn.pack(pady=8)

window.mainloop()`,
      check: {
        requireCodePatterns: [
          { pattern: 'import\\s+tkinter', message: 'Import tkinter!' },
          { pattern: '\\.pack\\s*\\(', message: 'Call .pack() to place your widgets inside the window.' }
        ],
        requireTkWidgets: ['Label', 'Button'],
        testCode: `
assert callable(change_mood), "Define a function named change_mood()."
change_mood()
assert "Activated" in msg_label.cget("text") or len(msg_label.cget("text")) > 0
`,
        successMessage: '🪟 GUI unlocked! Your clickable Tkinter window & button callback work!'
      }
    },
    quiz: [
      {
        question: 'Why do we write command=say_hi instead of command=say_hi() on a Tkinter Button?',
        options: [
          'Writing say_hi() would run the function immediately when building the window instead of waiting for a click!',
          'Tkinter forbids parentheses everywhere.',
          'say_hi without parentheses runs twice as fast.',
          'They do the exact same thing.'
        ],
        correctIndex: 0,
        explanation: 'Passing the function name without () tells Tkinter: "Save this function and call it ONLY when the button is clicked!"'
      },
      {
        question: 'What happens if you create a Label in Tkinter but forget to call .pack() (or .grid())?',
        options: [
          'It appears in the middle automatically.',
          'It never shows up in the window!',
          'It turns red.',
          'It closes the window.'
        ],
        correctIndex: 1,
        explanation: 'A layout manager like .pack() or .grid() is required to display any widget inside a window.'
      }
    ]
  },

  {
    id: 28,
    stage: 5,
    title: 'Interactive GUIs — Entry Boxes & Event Commands',
    shortTitle: 'Tkinter Entry & Events',
    tagline: 'Read typed user input from Entry boxes with .get() and update your GUI dynamically!',
    isProject: false,
    visualMode: 'tkinter',
    labBadge: '🪟 Live GUI Simulator + VSCode Lab',
    learn: {
      analogyTitle: 'A Digital Form & Submit Button',
      analogyText:
        'An <code>Entry</code> widget is a text input box inside your app window—just like the search bar on YouTube! When the user clicks your <code>Button</code>, your Python event function reaches into the box with <code>entry.get()</code>, processes the text, and updates an output <code>Label</code>!',
      explanation: [
        'Create a text box with <code>name_entry = tk.Entry(window)</code> and call <code>name_entry.pack()</code>.',
        'Inside your button\'s callback function, read whatever the user typed using <code>text = name_entry.get()</code>.',
        'Just like <code>input()</code>, <code>.get()</code> always returns a <strong>string</strong>—so wrap it in <code>int()</code> or <code>float()</code> inside a <code>try/except ValueError</code> block if you need numbers!'
      ],
      syntaxLabel: 'Reading an Entry Box with .get()',
      syntaxCode: `import tkinter as tk

window = tk.Tk()
window.title("Greeter")

name_box = tk.Entry(window)
name_box.pack(pady=6)

result_lbl = tk.Label(window, text="Type your name above!")
result_lbl.pack(pady=6)

def greet():
    user = name_box.get().strip()
    result_lbl.config(text=f"👋 Hello, {user}!")

tk.Button(window, text="Greet Me", command=greet).pack()
window.mainloop()`,
      localLabNote:
        '<strong>💡 Interactive Preview Tip:</strong> After clicking <strong>▶ Run Code</strong>, click inside the input box in the Tkinter Preview window, type a value, and click your button!',
      takeaways: [
        '<code>my_entry.get()</code> returns the current text typed into an Entry box.',
        'Remember: wire buttons with <code>command=my_func</code> (no parentheses <code>()</code>!).',
        'Always validate numeric Entry text with <code>try / except ValueError</code> so bad typing shows a friendly message instead of crashing.',
        '<code>my_entry.delete(0, tk.END)</code> clears the input box after submitting!'
      ]
    },
    explore: {
      intro:
        'Run this Dog-Years Calculator GUI! Type a number into the Entry box in the preview window and click Convert.',
      starterCode: `import tkinter as tk

window = tk.Tk()
window.title("🐶 Dog Years Calculator")
window.geometry("360x230")

tk.Label(window, text="Enter your dog's age (in years):", font=("Arial", 13)).pack(pady=6)

age_entry = tk.Entry(window)
age_entry.pack(pady=4)

output_lbl = tk.Label(window, text="Dog years will appear here!", font=("Arial", 14), fg="#0f766e")
output_lbl.pack(pady=10)

def convert_age():
    try:
        years = float(age_entry.get())
        dog_years = round(years * 7, 1)
        output_lbl.config(text=f"🐕 That is {dog_years} dog years!")
    except ValueError:
        output_lbl.config(text="⚠️ Please type a valid number!")

tk.Button(window, text="Calculate", command=convert_age).pack(pady=6)
window.mainloop()
`,
      tryIdeas: [
        'Type <code>4</code> into the Entry box and click Calculate—then try typing <code>woof</code> to test your error message!',
        'Add a button that clears the Entry box using <code>age_entry.delete(0, tk.END)</code>.'
      ]
    },
    practice: {
      title: 'Build a Personalized Shout-Out GUI',
      instructions:
        'Build a Tkinter app with an <code>Entry</code> box named <code>name_entry</code>, a <code>Label</code> named <code>greeting_lbl</code>, and a <code>Button</code> calling <code>make_greeting()</code> that reads <code>name_entry.get()</code> and updates <code>greeting_lbl</code>!',
      requirements: [
        'Create <code>name_entry = tk.Entry(window)</code> and pack it',
        'Create <code>greeting_lbl = tk.Label(window, text="...")</code> and pack it',
        'Define <code>def make_greeting():</code> that reads <code>name_entry.get()</code> and updates <code>greeting_lbl.config(text=f"Hello, {name}!")</code>',
        'Create a <code>Button</code> wired to <code>command=make_greeting</code> and pack it'
      ],
      starterCode: `import tkinter as tk

window = tk.Tk()
window.title("Shout-Out App")

name_entry = tk.Entry(window)
name_entry.pack()

greeting_lbl = tk.Label(window, text="Enter a name above")
greeting_lbl.pack()

# Define make_greeting() and create + pack your Button below:


window.mainloop()
`,
      hints: [
        'Inside <code>make_greeting()</code>: <code>name = name_entry.get()</code> then <code>greeting_lbl.config(text=f"Hello, {name}!")</code>.',
        'Add <code>tk.Button(window, text="Say Hi", command=make_greeting).pack()</code>.'
      ],
      solution: `import tkinter as tk

window = tk.Tk()
window.title("Shout-Out App")

name_entry = tk.Entry(window)
name_entry.pack()

greeting_lbl = tk.Label(window, text="Enter a name above")
greeting_lbl.pack()

def make_greeting():
    name = name_entry.get()
    greeting_lbl.config(text=f"Hello, {name}!")

tk.Button(window, text="Say Hi", command=make_greeting).pack()
window.mainloop()`,
      check: {
        requireTkWidgets: ['Entry', 'Label', 'Button'],
        testCode: `
name_entry.insert(0, "Zoe")
make_greeting()
assert "Zoe" in greeting_lbl.cget("text"), f"greeting_lbl should include 'Zoe', got {greeting_lbl.cget('text')!r}"
`,
        successMessage: '⚡ Dynamic GUI pro! Your Entry box and Button callback talk seamlessly!'
      }
    },
    quiz: [
      {
        question: 'Which method retrieves the text currently typed inside a Tkinter Entry widget?',
        options: ['entry.read()', 'entry.get()', 'entry.text()', 'entry.input()'],
        correctIndex: 1,
        explanation: 'entry.get() returns the current string inside an Entry box.'
      },
      {
        question: 'What data type does entry.get() always return?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 2,
        explanation: 'Just like input(), entry.get() always returns a string (str).'
      }
    ]
  },

  {
    id: 29,
    stage: 5,
    title: '[Project #5] Desktop GUI App',
    shortTitle: 'Project #5: Desktop GUI',
    tagline: 'Upgrade your Number Guessing Game or Unit Converter into a real clickable Desktop GUI App!',
    isProject: true,
    visualMode: 'tkinter',
    labBadge: '🪟 Live GUI Simulator + VSCode Lab',
    learn: {
      analogyTitle: 'Giving Your Terminal Engine a Sleek Dashboard',
      analogyText:
        'Look how far you have come! Earlier you built a Number Guessing Game (Lesson 12) and a Unit Converter (Lesson 14) in plain text. Now you can wrap that exact Python logic in a real clickable <strong>Tkinter Desktop App</strong>!',
      explanation: [
        'Great software separates <strong>Logic</strong> (computing conversions or checking guesses) from the <strong>UI</strong> (Entry boxes, Labels, and Buttons).',
        'In <strong>Project #5</strong>, you will explore a full clickable <strong>GUI Number Guessing Game</strong> in Step 2, and build a clickable <strong>GUI Temperature Converter App</strong> in Step 3!',
        'Both run interactively right here in our Tkinter Live Simulator AND can be copied directly into VSCode to run as a native Mac/Windows desktop app!'
      ],
      syntaxLabel: 'Connecting Game Logic to GUI Events',
      syntaxCode: `def check_guess():
    try:
        g = int(guess_entry.get())
        if g == secret:
            status_lbl.config(text="🏆 YOU WIN!", fg="green")
        elif g < secret:
            status_lbl.config(text="⬆️ Too low!", fg="blue")
        else:
            status_lbl.config(text="⬇️ Too high!", fg="red")
    except ValueError:
        status_lbl.config(text="⚠️ Enter a whole number!")`,
      localLabNote:
        '<strong>💻 VSCode Local Lab:</strong> After testing in our browser GUI simulator, click <strong>📋 Copy</strong>, save as <code>my_gui_app.py</code> in VSCode, and run <code>python3 my_gui_app.py</code> to show off your real desktop app to family & friends!',
      proTip:
        '<strong>🔗 Updating State Inside Button Callbacks (Avoid <code>UnboundLocalError</code>!):</strong><br/>' +
        'If your button callback changes a top-level counter like <code>tries += 1</code>, Python needs <code>global tries</code> at the top of the function—otherwise Python thinks <code>tries</code> is a brand-new empty local variable and raises <code>UnboundLocalError</code>!<br/>' +
        '<strong>OOP Bridge (Lessons 25–26):</strong> Even cleaner! In larger apps, wrap your window in a class (<code>class GuessingApp:</code>) and store <code>self.secret</code> and <code>self.tries</code> on <code>self</code>—then every method can update <code>self.tries += 1</code> with zero <code>global</code> keywords!',
      takeaways: [
        'Use <code>try/except ValueError</code> in every numeric GUI callback.',
        'When modifying a top-level counter inside a callback, declare <code>global tries</code> (or store it as <code>self.tries</code> inside an OOP class!).',
        'Pass callback names WITHOUT parentheses (<code>command=check_guess</code>).',
        'Add a "New Game" / "Reset" button so users can replay without reopening the window.'
      ]
    },
    explore: {
      intro:
        'Play the upgraded <strong>Desktop GUI Number Guessing Game</strong> right inside the Tkinter Preview window! Pick numbers from 1 to 20 and click Guess!',
      starterCode: `import random
import tkinter as tk

window = tk.Tk()
window.title("🎯 Number Guessing GUI")
window.geometry("380x260")

secret = random.randint(1, 20)
tries = 0

title_lbl = tk.Label(window, text="Guess a number (1 - 20)!", font=("Arial", 16))
title_lbl.pack(pady=8)

guess_entry = tk.Entry(window)
guess_entry.pack(pady=5)

feedback_lbl = tk.Label(window, text="Type a guess and click Check!", font=("Arial", 13), fg="#334155")
feedback_lbl.pack(pady=8)

def check_guess():
    global tries  # Needed to update top-level tries (or use self.tries in a class!)
    try:
        g = int(guess_entry.get())
        tries += 1
        if g == secret:
            feedback_lbl.config(text=f"🏆 BOOM! Got {secret} in {tries} tries!", fg="#16a34a")
        elif g < secret:
            feedback_lbl.config(text="⬆️ Too low! Try higher.", fg="#2563eb")
        else:
            feedback_lbl.config(text="⬇️ Too high! Try lower.", fg="#dc2626")
    except ValueError:
        feedback_lbl.config(text="⚠️ Please type a whole number!", fg="#d97706")

def new_game():
    global secret, tries
    secret = random.randint(1, 20)
    tries = 0
    guess_entry.delete(0, tk.END)
    feedback_lbl.config(text="🔄 New secret number picked! (1-20)", fg="#334155")

tk.Button(window, text="Check Guess", command=check_guess).pack(pady=4)
tk.Button(window, text="New Game", command=new_game).pack(pady=4)

window.mainloop()
`,
      tryIdeas: [
        'Play a full round in the preview window, then click <strong>New Game</strong>!',
        'Try upgrading the range to <code>1 to 50</code> and displaying the attempt count.'
      ]
    },
    practice: {
      title: '[Project #5] Clickable Celsius-to-Fahrenheit Converter GUI',
      instructions:
        'Upgrade your Lesson 14 Temperature Converter into a clickable Tkinter Desktop App!',
      requirements: [
        'Create <code>c_entry = tk.Entry(window)</code> and pack it',
        'Create <code>result_lbl = tk.Label(window, text="Enter °C above")</code> and pack it',
        'Define <code>def convert_c_to_f():</code> that reads <code>c_entry.get()</code>, converts to float inside <code>try/except ValueError</code>, computes <code>f = round((c * 9 / 5) + 32, 1)</code>, and updates <code>result_lbl.config(text=f"{f}°F")</code>',
        'Wire a <code>Button</code> to <code>command=convert_c_to_f</code> and pack it'
      ],
      starterCode: `import tkinter as tk

window = tk.Tk()
window.title("🌡️ Temp Converter GUI")
window.geometry("350x220")

tk.Label(window, text="Celsius to Fahrenheit", font=("Arial", 15)).pack(pady=6)

c_entry = tk.Entry(window)
c_entry.pack(pady=5)

result_lbl = tk.Label(window, text="Enter °C above", font=("Arial", 14))
result_lbl.pack(pady=8)

def convert_c_to_f():
    # Read c_entry, convert to Fahrenheit, and update result_lbl!
    pass

tk.Button(window, text="Convert to °F", command=convert_c_to_f).pack(pady=6)
window.mainloop()
`,
      hints: [
        'Inside <code>convert_c_to_f()</code>: <code>try: c = float(c_entry.get()); f = round((c * 9 / 5) + 32, 1); result_lbl.config(text=f"{f}°F")</code>.',
        'Add <code>except ValueError: result_lbl.config(text="Invalid number!")</code>.'
      ],
      solution: `import tkinter as tk

window = tk.Tk()
window.title("🌡️ Temp Converter GUI")
window.geometry("350x220")

tk.Label(window, text="Celsius to Fahrenheit", font=("Arial", 15)).pack(pady=6)

c_entry = tk.Entry(window)
c_entry.pack(pady=5)

result_lbl = tk.Label(window, text="Enter °C above", font=("Arial", 14))
result_lbl.pack(pady=8)

def convert_c_to_f():
    try:
        c = float(c_entry.get())
        f = round((c * 9 / 5) + 32, 1)
        result_lbl.config(text=f"{f}°F")
    except ValueError:
        result_lbl.config(text="⚠️ Please enter a number!")

tk.Button(window, text="Convert to °F", command=convert_c_to_f).pack(pady=6)
window.mainloop()`,
      check: {
        requireTkWidgets: ['Entry', 'Label', 'Button'],
        requireCodePatterns: [
          { pattern: 'except\\s+ValueError', message: 'Handle ValueError gracefully in case someone types letters!' }
        ],
        testCode: `
c_entry.insert(0, "100")
convert_c_to_f()
assert "212" in result_lbl.cget("text"), f"100°C should show 212°F, got {result_lbl.cget('text')!r}"
c_entry.insert(0, "cold")
convert_c_to_f()
assert len(result_lbl.cget("text")) > 0
`,
        successMessage: '🏆 Project #5 Complete! You built a crash-proof clickable Desktop GUI App!'
      }
    },
    quiz: [
      {
        question: 'In a Tkinter game, why is it helpful to put a "New Game" button inside the window?',
        options: [
          'So players can reset variables and replay immediately without closing and restarting the app.',
          'Because Tkinter crashes after 1 click.',
          'To delete Python from the computer.',
          'It is only for decoration.'
        ],
        correctIndex: 0,
        explanation: 'A reset callback cleanly picks a new secret and clears the Entry box for endless replayability!'
      },
      {
        question: 'How do you change a Tkinter Label\'s text color to green?',
        options: [
          'label.paint("green")',
          'label.config(fg="green")',
          'label.green = True',
          'window.text("green")'
        ],
        correctIndex: 1,
        explanation: 'fg (foreground color) sets the text color in Tkinter widgets!'
      }
    ]
  },

  {
    id: 30,
    stage: 5,
    title: '[Project #6 - Capstone] Game Leaderboard & Sorting Lab',
    shortTitle: 'Capstone: Sorting Lab',
    tagline: 'Rank players with sorted() and master step-by-step Bubble Sort & Selection Sort algorithms!',
    isProject: true,
    visualMode: 'sorting',
    labBadge: '📊 Interactive Sorting Visualizer',
    learn: {
      analogyTitle: 'Lining Up Playing Cards by Height',
      analogyText:
        'Imagine sorting a messy hand of numbered game cards! <strong>Bubble Sort</strong> walks down the line swapping side-by-side neighbors whenever they are out of order (so big numbers "bubble" to the end). <strong>Selection Sort</strong> scans the whole pile for the smallest card and swaps it into the front spot!',
      explanation: [
        'Welcome to your <strong>Final Capstone (Lesson 30)</strong>! Every major app—leaderboards, high scores, search results—depends on <strong>Sorting Algorithms</strong>.',
        '1. <strong>Python\'s 1-Line Swap Trick:</strong> Before sorting, meet Python\'s cleanest shortcut! Instead of juggling a 3rd temporary variable, you can swap two list items in one line: <code>arr[j], arr[j + 1] = arr[j + 1], arr[j]</code>.',
        '2. <strong>Python\'s Built-In Shortcut:</strong> <code>sorted(scores, reverse=True)</code> sorts instantly! You can even sort a list of player tuples/dicts using a <code>key=</code> function.',
        '3. <strong>Under the Hood (Computer Science!):</strong> Writing <strong>Bubble Sort</strong> and <strong>Selection Sort</strong> yourself teaches you how computers organize data step by step. Try the <strong>Interactive Sorting Visualizer</strong> on the right to watch every comparison and swap animate live!'
      ],
      syntaxLabel: '1-Line Swap Trick, sorted(), and Bubble Sort',
      syntaxCode: `# 0. Python's 1-Line Swap Trick (no temp variable needed!)
cards = [9, 3]
cards[0], cards[1] = cards[1], cards[0]  # cards is now [3, 9]!

# 1. Python built-in sorted()
leaderboard = [("Aria", 920), ("Kai", 1450), ("Nova", 1180)]
ranked = sorted(leaderboard, key=lambda p: p[1], reverse=True)

# 2. Bubble Sort (ascending) using the 1-line swap!
def bubble_sort(nums):
    arr = nums.copy()
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
      takeaways: [
        '<code>a, b = b, a</code> is Python\'s clean one-line variable swap!',
        '<strong>Bubble Sort</strong> compares adjacent pairs (<code>arr[j]</code> and <code>arr[j+1]</code>) and swaps if out of order.',
        '<strong>Selection Sort</strong> finds the minimum value in the unsorted portion and swaps it into position <code>i</code>.',
        'In real apps, Python\'s built-in <code>sorted()</code> uses Timsort, which is blazingly fast!'
      ]
    },
    explore: {
      intro:
        'Click <strong>▶ Animate Bubble Sort</strong> and <strong>▶ Animate Selection Sort</strong> in the Sorting Visualizer above the Terminal—then run this Capstone Leaderboard script to trace the swaps in Python!',
      starterCode: `# [Project #6 - Capstone] Game Leaderboard & Sorting Lab
players = [
    {"name": "Pixel", "score": 840},
    {"name": "Nova", "score": 1520},
    {"name": "Byte", "score": 1190},
    {"name": "Aria", "score": 1680},
    {"name": "Kai", "score": 975},
]

# 1. Instant Leaderboard using sorted() with key= and reverse=True
ranked = sorted(players, key=lambda p: p["score"], reverse=True)
print("🏆 === io Tech Center ARCADE LEADERBOARD ===")
for place, p in enumerate(ranked, start=1):
    medal = "🥇" if place == 1 else "🥈" if place == 2 else "🥉" if place == 3 else "  "
    print(f"{medal} #{place} {p['name']:8s} — {p['score']} pts")

# 2. Step-by-step Selection Sort on raw scores
def selection_sort(nums):
    arr = nums.copy()
    for i in range(len(arr)):
        min_idx = i
        for j in range(i + 1, len(arr)):
            if arr[j] < arr[min_idx]:
                min_idx = j
        arr[i], arr[min_idx] = arr[min_idx], arr[i]
    return arr

raw = [42, 18, 85, 31, 67]
print("\\nBefore Selection Sort:", raw)
print("After  Selection Sort:", selection_sort(raw))
`,
      tryIdeas: [
        'Click the visual <strong>Animate Bubble Sort</strong> and <strong>Animate Selection Sort</strong> buttons on the right!',
        'Add your own name and a mega score (like <code>2000</code>) to <code>players</code> and watch yourself take 🥇 #1!'
      ]
    },
    practice: {
      title: '[Final Capstone] Bubble Sort & Top-3 Leaderboard',
      instructions:
        'Complete the final graduation challenge! Write your own <code>bubble_sort(nums)</code> algorithm from scratch AND a <code>rank_leaderboard(players)</code> function using <code>sorted()</code>!',
      requirements: [
        '<code>bubble_sort(nums)</code>: returns a new list sorted from smallest to largest using nested <code>for</code> loops and neighbor swapping (do NOT call <code>sorted()</code> or <code>.sort()</code> inside <code>bubble_sort</code>!)',
        '<code>rank_leaderboard(players)</code>: takes a list of <code>(name, score)</code> tuples and returns them sorted highest-score-first using <code>sorted(..., key=..., reverse=True)</code>',
        'Print your sorted numbers and ranked leaderboard!'
      ],
      starterCode: `# Final Capstone Challenge: Bubble Sort + Leaderboard Ranking
def bubble_sort(nums):
    arr = nums.copy()
    # Implement nested for loops + swap arr[j], arr[j+1] = arr[j+1], arr[j]
    return arr

def rank_leaderboard(players):
    # Return players sorted by score highest -> lowest using sorted()
    return players

print("Bubble Sorted:", bubble_sort([64, 25, 12, 22, 11]))
scores = [("Zoe", 420), ("Max", 890), ("Luna", 650)]
print("Leaderboard:", rank_leaderboard(scores))
`,
      hints: [
        'In <code>bubble_sort</code>: <code>n = len(arr)</code>, outer <code>for i in range(n):</code>, inner <code>for j in range(n - i - 1):</code>, if <code>arr[j] > arr[j + 1]: arr[j], arr[j + 1] = arr[j + 1], arr[j]</code>.',
        'In <code>rank_leaderboard</code>: <code>return sorted(players, key=lambda p: p[1], reverse=True)</code>.'
      ],
      solution: `def bubble_sort(nums):
    arr = nums.copy()
    n = len(arr)
    for i in range(n):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

def rank_leaderboard(players):
    return sorted(players, key=lambda p: p[1], reverse=True)

print("Bubble Sorted:", bubble_sort([64, 25, 12, 22, 11]))
scores = [("Zoe", 420), ("Max", 890), ("Luna", 650)]
print("Leaderboard:", rank_leaderboard(scores))`,
      check: {
        requireCodePatterns: [
          { pattern: 'def\\s+bubble_sort', message: 'Define bubble_sort(nums).' },
          { pattern: 'sorted\\s*\\(', message: 'Use sorted() inside rank_leaderboard(players).' }
        ],
        testCode: `
assert bubble_sort([5, 1, 4, 2, 8]) == [1, 2, 4, 5, 8], "bubble_sort([5,1,4,2,8]) failed!"
assert bubble_sort([10, -3, 7, 0]) == [-3, 0, 7, 10], "bubble_sort should handle negative numbers too!"
ranked = rank_leaderboard([("A", 10), ("B", 50), ("C", 30)])
assert ranked == [("B", 50), ("C", 30), ("A", 10)], f"Expected highest-first ranking, got {ranked}"
`,
        successMessage: '🎓 CAPSTONE MASTERED! You built Bubble Sort from scratch and ranked a real game leaderboard!'
      }
    },
    quiz: [
      {
        question: 'In Bubble Sort, which elements are compared and swapped during each inner step?',
        options: [
          'The first and last elements only.',
          'Adjacent (side-by-side) elements arr[j] and arr[j + 1].',
          'Random elements.',
          'Only even numbers.'
        ],
        correctIndex: 1,
        explanation: 'Bubble Sort repeatedly compares adjacent neighbors and swaps them if they are out of order!'
      },
      {
        question: 'How do you sort a list of numbers from HIGHEST to LOWEST with Python\'s built-in sorted()?',
        options: [
          'sorted(nums, back=True)',
          'sorted(nums, reverse=True)',
          'sorted(nums, down=True)',
          'nums.reverse_sort()'
        ],
        correctIndex: 1,
        explanation: 'Passing reverse=True to sorted() sorts in descending (highest-to-lowest) order!'
      }
    ]
  }
];
