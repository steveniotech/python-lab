// Stage 4: Resilient Code & Game Architecture (Lessons 19-24)

export const STAGE_4_LESSONS = [
  {
    id: 19,
    stage: 4,
    title: 'Grids & Maps — 2D Lists',
    shortTitle: '2D Lists & Game Grids',
    tagline: 'Build game boards and mini dungeon maps with rows and columns using grid[row][col]!',
    isProject: false,
    learn: {
      analogyTitle: 'A Chessboard or Battleship Grid',
      analogyText:
        'A <strong>2D List</strong> (a list of lists!) is just like a game board! Each inner list is a <strong>row</strong>, and each slot inside that row is a <strong>column</strong>. To find any tile, give its address: <code>board[row][col]</code>!',
      explanation: [
        'Video games like Tic-Tac-Toe, Minesweeper, Minecraft chunks, and RPG tile maps all use 2D grids.',
        'Remember: BOTH rows and columns start counting at <code>0</code>! The top-left corner is <code>grid[0][0]</code>.',
        'To print a grid neatly, loop through each row: <code>for row in grid: print(" ".join(row))</code>.'
      ],
      syntaxLabel: '3x3 Tic-Tac-Toe Grid',
      syntaxCode: `board = [
    ["X", ".", "O"],
    [".", "X", "."],
    ["O", ".", "X"]
]

print("Center tile:", board[1][1])   # "X"
board[0][1] = "O"                    # Row 0, Col 1

for row in board:
    print(" | ".join(row))`,
      takeaways: [
        '<code>grid[row][col]</code> accesses the row FIRST, then the column.',
        'Nested <code>for</code> loops (a loop inside a loop) let you inspect every single cell in a grid!',
        '2D lists power boards, pixel art, and dungeon maps.'
      ]
    },
    explore: {
      intro:
        'Explore this Mini Dungeon Map! Notice how the Hero (<code>@</code>) can walk to a treasure chest (<code>$</code>) by updating <code>grid[row][col]</code>.',
      starterCode: `# Mini Dungeon Tile Map (4x4)
dungeon = [
    ["@", ".", "#", "."],
    [".", ".", "#", "."],
    [".", "#", ".", "."],
    [".", ".", ".", "$"]
]

def print_map(grid):
    print("🗺️ === DUNGEON MAP ===")
    for row in grid:
        print("  " + " ".join(row))

print_map(dungeon)
print("\\nTile at row 3, col 3:", dungeon[3][3])

# Move Hero '@' down from (0,0) to (1,0)!
dungeon[0][0] = "."
dungeon[1][0] = "@"
print("\\nAfter moving south:")
print_map(dungeon)
`,
      tryIdeas: [
        'Place a monster <code>"M"</code> at row 2, column 2 (<code>dungeon[2][2] = "M"</code>).',
        'Count how many walls (<code>"#"</code>) are in the dungeon using a nested <code>for</code> loop!'
      ]
    },
    practice: {
      title: 'Tic-Tac-Toe Winning Move & Counter',
      instructions:
        'Place the winning <code>"X"</code> in the center of a 3×3 Tic-Tac-Toe board, then count how many <code>"X"</code> tiles are on the board!',
      requirements: [
        'Start with the 3×3 <code>board</code> provided',
        'Place <code>"X"</code> into the center cell at row <code>1</code>, column <code>1</code> (<code>board[1][1] = "X"</code>)',
        'Use a nested <code>for</code> loop to count all <code>"X"</code> cells into a variable named <code>x_count</code> (should equal <code>3</code>)',
        'Print each row of the board'
      ],
      starterCode: `board = [
    ["X", "O", "."],
    [".", ".", "O"],
    [".", ".", "X"]
]

# 1. Place "X" in the center cell (row 1, col 1)


# 2. Count all "X" tiles using a nested for loop
x_count = 0


for row in board:
    print(" ".join(row))
print("Total X tiles:", x_count)
`,
      hints: [
        'Set the center tile with: <code>board[1][1] = "X"</code>.',
        'Nested loop: <code>for row in board:</code> -> <code>for cell in row:</code> -> <code>if cell == "X": x_count += 1</code>.'
      ],
      solution: `board = [
    ["X", "O", "."],
    [".", ".", "O"],
    [".", ".", "X"]
]

board[1][1] = "X"

x_count = 0
for row in board:
    for cell in row:
        if cell == "X":
            x_count += 1

for row in board:
    print(" ".join(row))
print("Total X tiles:", x_count)`,
      check: {
        testCode: `
assert board[1][1] == "X", "Place 'X' at board[1][1]!"
assert x_count == 3, f"Expected x_count == 3, got {x_count}"
`,
        successMessage: '🎯 Three in a row! You mastered 2D list coordinates and nested grid loops!'
      }
    },
    quiz: [
      {
        question: 'In grid = [["A", "B"], ["C", "D"]], what is grid[1][0]?',
        options: ['"A"', '"B"', '"C"', '"D"'],
        correctIndex: 2,
        explanation: 'Row 1 is ["C", "D"], and column 0 of that row is "C"!'
      },
      {
        question: 'Which index comes FIRST in grid[row][col]?',
        options: ['The column index', 'The row index', 'Either one', 'The total length'],
        correctIndex: 1,
        explanation: 'Always row first, then column: grid[row][col].'
      }
    ]
  },

  {
    id: 20,
    stage: 4,
    title: 'Bulletproof Programs — Exception Handling',
    shortTitle: 'try / except Handling',
    tagline: 'Stop crashes cold! Catch ValueError and ZeroDivisionError gracefully with try / except.',
    isProject: false,
    learn: {
      analogyTitle: 'A Safety Net Under a Trapeze Artist',
      analogyText:
        'Normally, if a user types <code>"banana"</code> when your game asks for a number, Python crashes immediately with a scary red <code>ValueError</code>! Putting risky code inside a <code>try / except</code> block is like stretching a safety net underneath: if an error falls, <code>except</code> catches it safely and keeps your app running!',
      explanation: [
        'Two of the most common runtime errors in Python are:',
        '• <code>ValueError</code>: trying to convert non-numeric text like <code>int("hello")</code>.<br/>• <code>ZeroDivisionError</code>: trying to divide a number by <code>0</code> (like <code>10 / 0</code>).',
        'Put the risky lines inside <code>try:</code>, and handle each error politely in its own <code>except ErrorType:</code> block!'
      ],
      syntaxLabel: 'Catching ValueError & ZeroDivisionError',
      syntaxCode: `try:
    cookies = int(input("How many cookies? "))
    friends = int(input("How many friends? "))
    each = cookies / friends
    print(f"Everyone gets {each:.1f} cookies!")
except ValueError:
    print("⚠️ Please type whole numbers only!")
except ZeroDivisionError:
    print("⚠️ You can't divide cookies among 0 friends!")`,
      takeaways: [
        '<code>try:</code> wraps code that might fail because of bad input or math.',
        'Catch specific exceptions like <code>ValueError</code> and <code>ZeroDivisionError</code>.',
        'Combine <code>while True:</code> + <code>try/except</code> to keep asking until the user enters a valid number!'
      ]
    },
    explore: {
      intro:
        'Try breaking this Bulletproof Number Asker! Run it and purposely type <code>"pizza"</code> or <code>0</code> to watch the safety net catch every mistake without crashing.',
      starterCode: `# Bulletproof Input Loop + Safe Division
while True:
    try:
        num = int(input("Enter a number to divide 100 by: "))
        result = 100 / num
        print(f"✅ 100 / {num} = {result:.2f}")
        break
    except ValueError:
        print("❌ Oops! That's not a whole number. Try again!")
    except ZeroDivisionError:
        print("❌ Oops! You cannot divide by zero. Try another number!")
`,
      tryIdeas: [
        'Type <code>abc</code>, then type <code>0</code>, then type <code>4</code> to test every branch!',
        'Add an <code>else:</code> or <code>finally:</code> print line to see when it runs.'
      ]
    },
    practice: {
      title: 'Safe Divider Function',
      instructions:
        'Write a crash-proof function <code>safe_divide(a_text, b_text)</code> that converts two string inputs to floats and divides <code>a / b</code>, catching errors cleanly!',
      requirements: [
        'Define <code>def safe_divide(a_text, b_text):</code>',
        'Inside a <code>try:</code> block, return <code>float(a_text) / float(b_text)</code>',
        'Catch <code>ZeroDivisionError</code> and return <code>"Cannot divide by zero"</code>',
        'Catch <code>ValueError</code> and return <code>"Invalid number"</code>'
      ],
      starterCode: `def safe_divide(a_text, b_text):
    # Use try / except ValueError / except ZeroDivisionError:
    pass

print(safe_divide("10", "2"))
print(safe_divide("10", "0"))
print(safe_divide("ten", "2"))
`,
      hints: [
        'Inside <code>try:</code> write <code>return float(a_text) / float(b_text)</code>.',
        'Add <code>except ZeroDivisionError: return "Cannot divide by zero"</code> and <code>except ValueError: return "Invalid number"</code>.'
      ],
      solution: `def safe_divide(a_text, b_text):
    try:
        return float(a_text) / float(b_text)
    except ZeroDivisionError:
        return "Cannot divide by zero"
    except ValueError:
        return "Invalid number"

print(safe_divide("10", "2"))
print(safe_divide("10", "0"))
print(safe_divide("ten", "2"))`,
      check: {
        requireCodePatterns: [
          { pattern: '\\btry\\s*:', message: 'Use a try: block!' },
          { pattern: 'except\\s+ZeroDivisionError', message: 'Catch ZeroDivisionError explicitly!' },
          { pattern: 'except\\s+ValueError', message: 'Catch ValueError explicitly!' }
        ],
        testCode: `
assert safe_divide("10", "2") == 5.0, "safe_divide('10', '2') should return 5.0."
assert safe_divide("10", "0") == "Cannot divide by zero", "Should catch ZeroDivisionError."
assert safe_divide("abc", "2") == "Invalid number", "Should catch ValueError."
`,
        successMessage: '🛡️ Crash-proof! Your code handled bad text AND division by zero smoothly!'
      }
    },
    quiz: [
      {
        question: 'Which exception happens when you run int("hello")?',
        options: ['ZeroDivisionError', 'ValueError', 'NameError', 'IndexError'],
        correctIndex: 1,
        explanation: 'int() expects digits, so passing "hello" raises a ValueError.'
      },
      {
        question: 'What happens if NO error occurs inside the try: block?',
        options: [
          'The except block runs anyway.',
          'Python skips the except blocks and continues normally.',
          'The program stops.',
          'It asks the user for input.'
        ],
        correctIndex: 1,
        explanation: 'except blocks ONLY run if a matching error happens inside the try block!'
      }
    ]
  },

  {
    id: 21,
    stage: 4,
    title: 'Saving Memories — File Reading & Writing',
    shortTitle: 'File I/O (open)',
    tagline: 'Save high scores and notes to files using with open(), "w", "r", and "a" modes!',
    isProject: false,
    learn: {
      analogyTitle: 'A Notebook vs. A Whiteboard',
      analogyText:
        'Variables in RAM are like writing on a whiteboard—when the program ends, the board gets wiped clean! Writing to a <strong>file</strong> is like writing in a permanent notebook so your game can remember high scores and saved worlds next time!',
      explanation: [
        'Always open files using <code>with open("filename.txt", mode) as f:</code>—the <code>with</code> keyword automatically closes the file safely when you are done!',
        'The 3 essential file modes:',
        '• <code>"w"</code> (<strong>Write</strong>): creates a fresh file (or overwrites old content).<br/>• <code>"a"</code> (<strong>Append</strong>): adds new lines to the END without erasing old ones.<br/>• <code>"r"</code> (<strong>Read</strong>): opens an existing file so you can read it with <code>f.read()</code> or <code>f.readlines()</code>.'
      ],
      syntaxLabel: 'Writing, Appending, and Reading Files',
      syntaxCode: `# Write a brand new file
with open("diary.txt", "w") as f:
    f.write("Day 1: Started my Python quest!\\n")

# Append a second line
with open("diary.txt", "a") as f:
    f.write("Day 2: Learned file I/O!\\n")

# Read it back!
with open("diary.txt", "r") as f:
    content = f.read()
print(content)`,
      takeaways: [
        'Use <code>with open(path, mode) as f:</code> so files always close automatically.',
        '<code>"w"</code> overwrites everything; <code>"a"</code> keeps old data and adds to the end.',
        'Add <code>\\n</code> at the end of strings to start a new line in the file!'
      ]
    },
    explore: {
      intro:
        'Run this High-Score File Logger! Notice the <code>📁 files</code> badge in the Terminal header showing your live virtual file right in the browser!',
      starterCode: `# Saving & Reading High Scores in a File
with open("scores.txt", "w") as f:
    f.write("Nova: 1200\\n")
    f.write("Pixel: 950\\n")

# Append one more player!
with open("scores.txt", "a") as f:
    f.write("Echo: 1450\\n")

# Read the file line by line
print("🏆 === SAVED LEADERBOARD ===")
with open("scores.txt", "r") as f:
    for line in f:
        print("  ⭐", line.strip())
`,
      tryIdeas: [
        'Add your own name and score using another <code>"a"</code> block!',
        'See what happens if you change <code>"a"</code> to <code>"w"</code> (it wipes the earlier lines!).'
      ]
    },
    practice: {
      title: 'Quest Log File Saver',
      instructions:
        'Write a program that creates a file named <code>"quest.txt"</code> with <code>"w"</code>, appends a second line with <code>"a"</code>, and then reads the entire file into a variable named <code>saved_text</code>!',
      requirements: [
        'Open <code>"quest.txt"</code> in <code>"w"</code> mode and write <code>"Hero: Aria\\n"</code>',
        'Open <code>"quest.txt"</code> in <code>"a"</code> mode and write <code>"Gold: 500\\n"</code>',
        'Open <code>"quest.txt"</code> in <code>"r"</code> mode and read it into <code>saved_text = f.read()</code>',
        'Print <code>saved_text</code>'
      ],
      starterCode: `# 1. Write "Hero: Aria\\n" to quest.txt with "w" mode


# 2. Append "Gold: 500\\n" to quest.txt with "a" mode


# 3. Read quest.txt into saved_text with "r" mode
saved_text = ""

print(saved_text)
`,
      hints: [
        'Use <code>with open("quest.txt", "w") as f: f.write("Hero: Aria\\n")</code>.',
        'Then repeat with <code>"a"</code> for <code>"Gold: 500\\n"</code>, and finally <code>with open("quest.txt", "r") as f: saved_text = f.read()</code>.'
      ],
      solution: `with open("quest.txt", "w") as f:
    f.write("Hero: Aria\\n")

with open("quest.txt", "a") as f:
    f.write("Gold: 500\\n")

with open("quest.txt", "r") as f:
    saved_text = f.read()

print(saved_text)`,
      check: {
        requireCodePatterns: [
          { pattern: 'with\\s+open\\s*\\(', message: 'Use `with open(...) as f:` for safe file handling.' },
          { pattern: '["\']a["\']', message: 'Use append mode "a" to add the second line!' }
        ],
        testCode: `
assert "Hero: Aria" in saved_text and "Gold: 500" in saved_text, "saved_text must contain both lines from quest.txt!"
`,
        successMessage: '💾 Memory saved! You can now persist files with write, append, and read!'
      }
    },
    quiz: [
      {
        question: 'Which mode should you use to ADD a new score to highscores.txt without deleting old scores?',
        options: ['"w"', '"r"', '"a"', '"x"'],
        correctIndex: 2,
        explanation: '"a" stands for append—it keeps existing data and adds new text to the end.'
      },
      {
        question: 'Why is `with open("file.txt", "r") as f:` better than just `f = open("file.txt")`?',
        options: [
          'It automatically closes the file safely when the indented block finishes.',
          'It makes the text colorful.',
          'It doubles the file size.',
          'It automatically deletes the file.'
        ],
        correctIndex: 0,
        explanation: 'The `with` statement guarantees the file closes cleanly, even if an error happens!'
      }
    ]
  },

  {
    id: 22,
    stage: 4,
    title: 'Python Shortcuts & Standard Library',
    shortTitle: 'Comprehensions & Stdlib',
    tagline: 'Write sleek one-line list comprehensions and unlock datetime and os.path.exists()!',
    isProject: false,
    learn: {
      analogyTitle: 'The Coder\'s Swiss Army Knife',
      analogyText:
        'Python comes "batteries included"—a huge <strong>Standard Library</strong> of built-in tools like a calendar (<code>datetime</code>), a file checker (<code>os.path.exists()</code>), and a dictionary saver (<code>json</code>). Plus, <strong>List Comprehensions</strong> let you build new lists in one super-clean line!',
      explanation: [
        '<strong>List Comprehension</strong> turns a 3-line <code>for</code> loop into one expressive line: <code>squares = [n * n for n in range(1, 6)]</code> → <code>[1, 4, 9, 16, 25]</code>! You can even add a filter: <code>[n for n in nums if n > 10]</code>.',
        '<strong><code>datetime</code></strong>: grab today\'s date and time with <code>datetime.datetime.now()</code>.',
        '<strong><code>os.path.exists("save.txt")</code></strong>: returns <code>True</code> if a file already exists, so your game knows whether to Load a saved game or start a New Game!',
        '<strong><code>json</code></strong>: converts Python dictionaries &amp; lists into clean text (and back!) using <code>json.dumps()</code> / <code>json.loads()</code> for strings, or <code>json.dump(data, f)</code> / <code>json.load(f)</code> for files—super handy for saving game worlds in Lesson 24!'
      ],
      syntaxLabel: 'Comprehensions, datetime, os.path.exists() & json',
      syntaxCode: `import os
import datetime
import json

# 1. List comprehension with filter
nums = [3, 8, 12, 5, 20]
big_doubled = [n * 2 for n in nums if n >= 10]
print("Big doubled:", big_doubled)  # [24, 40]

# 2. Date & safe file check
today = datetime.date.today()
print("Today's date:", today)
print("Save exists?", os.path.exists("save.json"))

# 3. Convert a dictionary to JSON text and back!
hero = {"name": "Nova", "gold": 120}
text = json.dumps(hero)             # Dict -> JSON string
restored = json.loads(text)         # JSON string -> Dict
print("Restored gold:", restored["gold"])`,
      takeaways: [
        '<code>[expression for item in list if condition]</code> builds filtered/transformed lists in one line.',
        '<code>os.path.exists(filename)</code> prevents <code>FileNotFoundError</code> before reading a file!',
        '<code>datetime.datetime.now()</code> timestamps logs, journals, and game saves.',
        '<code>json.dump()</code> / <code>json.load()</code> (and <code>dumps</code>/<code>loads</code>) save and restore Python dictionaries effortlessly!'
      ]
    },
    explore: {
      intro:
        'Run this Save-File Timestamp, JSON Preview & Power-Up Filter lab to see list comprehensions, <code>datetime</code>, <code>os.path.exists()</code>, and <code>json</code> working together!',
      starterCode: `import os
import datetime
import json

# 1. List comprehension: boost all scores by +10, keeping only scores >= 50
raw_scores = [30, 55, 80, 42, 95]
passing_boosted = [s + 10 for s in raw_scores if s >= 50]
print("Passing Boosted Scores:", passing_boosted)

# 2. Timestamp with datetime
now = datetime.datetime.now().strftime("%Y-%m-%d %H:%M")
print("Current Timestamp:", now)

# 3. Preview json.dumps() / json.loads() with a player dictionary
profile = {"player": "Aria", "scores": passing_boosted, "saved_at": now}
json_text = json.dumps(profile)
print("As JSON text:", json_text)
loaded_back = json.loads(json_text)
print("Loaded player:", loaded_back["player"])

# 4. Safe file existence check
filename = "game_log.json"
if not os.path.exists(filename):
    with open(filename, "w") as f:
        json.dump(profile, f)
    print(f"Created new file: {filename}")
else:
    print(f"Found existing file: {filename}")
`,
      tryIdeas: [
        'Run the code TWICE—notice how on the second run, <code>os.path.exists()</code> finds the file you created!',
        'Write a list comprehension that makes all names uppercase: <code>[n.upper() for n in ["amy", "ben"]]</code>.'
      ]
    },
    practice: {
      title: 'List Comprehension & File Guard',
      instructions:
        'Use a list comprehension to filter & double even numbers, and use <code>os.path.exists()</code> to check for a file!',
      requirements: [
        'Given <code>numbers = [1, 2, 3, 4, 5, 6, 7, 8]</code>',
        'Use a <strong>list comprehension</strong> to create <code>evens_times_10</code> containing <code>n * 10</code> for every even number in <code>numbers</code> (should be <code>[20, 40, 60, 80]</code>)',
        'Import <code>os</code> and store <code>has_file = os.path.exists("missing_xyz.txt")</code> (should be <code>False</code>)',
        'Import <code>datetime</code> and store <code>current_year = datetime.date.today().year</code>'
      ],
      starterCode: `import os
import datetime

numbers = [1, 2, 3, 4, 5, 6, 7, 8]

# 1. Build evens_times_10 using a list comprehension
evens_times_10 = []

# 2. Check if "missing_xyz.txt" exists
has_file = True

# 3. Get the current year using datetime
current_year = 0

print(evens_times_10, has_file, current_year)
`,
      hints: [
        'List comprehension: <code>evens_times_10 = [n * 10 for n in numbers if n % 2 == 0]</code>.',
        'Use <code>has_file = os.path.exists("missing_xyz.txt")</code> and <code>current_year = datetime.date.today().year</code>.'
      ],
      solution: `import os
import datetime

numbers = [1, 2, 3, 4, 5, 6, 7, 8]
evens_times_10 = [n * 10 for n in numbers if n % 2 == 0]
has_file = os.path.exists("missing_xyz.txt")
current_year = datetime.date.today().year

print(evens_times_10, has_file, current_year)`,
      check: {
        requireCodePatterns: [
          { pattern: '\\[.*for\\s+.*in\\s+numbers', message: 'Use a one-line list comprehension `[... for ... in numbers ...]`!' },
          { pattern: 'os\\.path\\.exists', message: 'Use os.path.exists() to check if the file exists.' }
        ],
        testCode: `
assert evens_times_10 == [20, 40, 60, 80], f"Expected [20, 40, 60, 80], got {evens_times_10}"
assert has_file is False, "has_file should be False."
assert isinstance(current_year, int) and current_year >= 2024, "Use datetime.date.today().year for current_year."
`,
        successMessage: '⚡ Pythonic pro! You wield list comprehensions and standard library tools with ease!'
      }
    },
    quiz: [
      {
        question: 'What does [x + 1 for x in [10, 20, 30]] produce?',
        options: ['[10, 20, 30]', '[11, 21, 31]', '63', 'Error'],
        correctIndex: 1,
        explanation: 'It adds 1 to each element in [10, 20, 30], creating [11, 21, 31].'
      },
      {
        question: 'Why check os.path.exists("save.txt") before opening "save.txt" in "r" mode?',
        options: [
          'Opening a missing file in "r" mode causes a FileNotFoundError crash.',
          'os.path.exists() creates the file automatically.',
          'It deletes old files.',
          'Python requires it before every print().'
        ],
        correctIndex: 0,
        explanation: 'Checking if the file exists lets your game safely fall back to starting a fresh game if no save exists yet!'
      }
    ]
  },

  {
    id: 23,
    stage: 4,
    title: '[Project #4 - Part 1] Kingdom Text Adventure Game (Core Loop)',
    shortTitle: 'Project #4A: Kingdom Core',
    tagline: 'Rule a digital kingdom! Manage gold, population, food, and happiness with random events.',
    isProject: true,
    learn: {
      analogyTitle: 'Being the Mayor of a Simulation Game',
      analogyText:
        'Strategy games like Minecraft Villages or SimCity track your world inside a single <strong>state dictionary</strong> (gold, population, food, happiness). Every year (loop turn), you make one big ruler decision AND survive a surprise random event!',
      explanation: [
        'In <strong>Project #4 - Part 1</strong>, we design the clean core architecture of our <strong>Kingdom Text Adventure</strong>:',
        '1. Store all resources in one dictionary: <code>kingdom = {"year": 1, "gold": 100, "pop": 50, "food": 80, "happiness": 75}</code>.<br/>2. Each turn, display the Royal Dashboard.<br/>3. Let the ruler choose: (1) Buy Food, (2) Host Festival, or (3) Collect Taxes.<br/>4. Trigger a surprise random event (Bountiful Harvest, Bandit Raid, Traveling Merchant)!'
      ],
      syntaxLabel: 'Kingdom State & Action Handler',
      syntaxCode: `kingdom = {"year": 1, "gold": 100, "pop": 50, "food": 80, "happiness": 75}

def apply_action(k, choice):
    if choice == "1" and k["gold"] >= 20:
        k["gold"] -= 20
        k["food"] += 30
    elif choice == "2" and k["gold"] >= 25:
        k["gold"] -= 25
        k["happiness"] += 15
    elif choice == "3":
        k["gold"] += 30
        k["happiness"] -= 10`,
      takeaways: [
        'Keeping all game state in ONE dictionary makes passing it to functions (and saving it in Lesson 24!) super easy.',
        'Check lose conditions every turn (e.g., if food <= 0 or happiness <= 0, the kingdom collapses!).'
      ]
    },
    explore: {
      intro:
        'Play 3 turns of the Kingdom Text Adventure! Balance gold, food, and happiness while surviving random events.',
      starterCode: `import random

kingdom = {"year": 1, "gold": 100, "pop": 50, "food": 60, "happiness": 75}

events = [
    ("🌾 Bumper Harvest! +25 food", "food", 25),
    ("🏴‍☠️ Bandit Raid! -20 gold", "gold", -20),
    ("🎪 Traveling Circus! +10 happiness", "happiness", 10),
    ("👶 New Settlers! +10 population", "pop", 10),
]

print("👑 === WELCOME TO PYTHONIA KINGDOM ===")

for _ in range(3):
    print(f"\\n--- Year {kingdom['year']} ---")
    print(f"💰 Gold: {kingdom['gold']} | 👥 Pop: {kingdom['pop']} | 🍞 Food: {kingdom['food']} | 😊 Happy: {kingdom['happiness']}")
    print("Actions: [1] Buy Food (-20g, +30f) | [2] Festival (-25g, +15h) | [3] Tax (+30g, -10h)")

    action = input("Your decree (1/2/3): ").strip()
    if action == "1" and kingdom["gold"] >= 20:
        kingdom["gold"] -= 20
        kingdom["food"] += 30
    elif action == "2" and kingdom["gold"] >= 25:
        kingdom["gold"] -= 25
        kingdom["happiness"] += 15
    elif action == "3":
        kingdom["gold"] += 30
        kingdom["happiness"] -= 10
    else:
        print("Skipped turn or not enough gold!")

    # Random event!
    msg, stat, delta = random.choice(events)
    kingdom[stat] += delta
    print(f"🎲 Random Event: {msg}")

    # Citizens eat food every year
    kingdom["food"] -= 15
    kingdom["year"] += 1

print("\\n🏰 Final Kingdom Stats:", kingdom)
`,
      tryIdeas: [
        'Play all 3 years and try to end with Happiness above 80!',
        'Add a 5th random event like <code>("🐉 Dragon Sighting! -15 happiness", "happiness", -15)</code>.'
      ]
    },
    practice: {
      title: 'Kingdom Turn Action & Collapse Check',
      instructions:
        'Implement two core functions for the Kingdom game: <code>take_turn(k, action)</code> and <code>is_kingdom_alive(k)</code>.',
      requirements: [
        '<code>take_turn(k, action)</code> updates dictionary <code>k</code> in place:<br/>• <code>"food"</code>: <code>k["gold"] -= 20</code>, <code>k["food"] += 30</code><br/>• <code>"festival"</code>: <code>k["gold"] -= 25</code>, <code>k["happiness"] += 15</code><br/>• <code>"tax"</code>: <code>k["gold"] += 30</code>, <code>k["happiness"] -= 10</code><br/>• Always increments <code>k["year"] += 1</code>',
        '<code>is_kingdom_alive(k)</code> returns <code>True</code> if <code>k["food"] > 0 and k["happiness"] > 0 and k["pop"] > 0</code>, otherwise <code>False</code>'
      ],
      starterCode: `kingdom = {"year": 1, "gold": 100, "pop": 50, "food": 60, "happiness": 70}

def take_turn(k, action):
    # Update k based on "food", "festival", or "tax", and add 1 to k["year"]
    pass

def is_kingdom_alive(k):
    # Return True if food > 0, happiness > 0, and pop > 0
    pass

take_turn(kingdom, "food")
print(kingdom, "Alive?", is_kingdom_alive(kingdom))
`,
      hints: [
        'Use <code>if action == "food":</code>, <code>elif action == "festival":</code>, <code>elif action == "tax":</code>, and finish with <code>k["year"] += 1</code>.',
        'In <code>is_kingdom_alive(k)</code>: <code>return k["food"] > 0 and k["happiness"] > 0 and k["pop"] > 0</code>.'
      ],
      solution: `kingdom = {"year": 1, "gold": 100, "pop": 50, "food": 60, "happiness": 70}

def take_turn(k, action):
    if action == "food":
        k["gold"] -= 20
        k["food"] += 30
    elif action == "festival":
        k["gold"] -= 25
        k["happiness"] += 15
    elif action == "tax":
        k["gold"] += 30
        k["happiness"] -= 10
    k["year"] += 1

def is_kingdom_alive(k):
    return k["food"] > 0 and k["happiness"] > 0 and k["pop"] > 0

take_turn(kingdom, "food")
print(kingdom, "Alive?", is_kingdom_alive(kingdom))`,
      check: {
        testCode: `
k1 = {"year": 1, "gold": 100, "pop": 50, "food": 60, "happiness": 70}
take_turn(k1, "food")
assert k1["gold"] == 80 and k1["food"] == 90 and k1["year"] == 2, f"Unexpected after 'food': {k1}"
take_turn(k1, "tax")
assert k1["gold"] == 110 and k1["happiness"] == 60 and k1["year"] == 3, f"Unexpected after 'tax': {k1}"
assert is_kingdom_alive(k1) is True
assert is_kingdom_alive({"year": 3, "gold": 50, "pop": 50, "food": 0, "happiness": 50}) is False
`,
        successMessage: '👑 Long live the ruler! Your Kingdom core engine works cleanly!'
      }
    },
    quiz: [
      {
        question: 'Why is storing all kingdom resources in a single dictionary better than 5 separate global variables?',
        options: [
          'It is easy to pass into functions and save/load all at once!',
          'Dictionaries run 1000x faster than integers.',
          'Python only allows 3 global variables.',
          'It prevents players from typing input.'
        ],
        correctIndex: 0,
        explanation: 'A single state dictionary keeps your game architecture tidy and makes saving/loading effortless!'
      },
      {
        question: 'In the kingdom loop, what does `k["year"] += 1` do?',
        options: [
          'Resets the year to 1.',
          'Advances the kingdom calendar by 1 year.',
          'Deletes the year key.',
          'Multiplies gold by 1.'
        ],
        correctIndex: 1,
        explanation: '+= 1 adds 1 to the current year stored inside dictionary k.'
      }
    ]
  },

  {
    id: 24,
    stage: 4,
    title: '[Project #4 - Part 2] Kingdom Game (Save/Load & Crash-Proofing)',
    shortTitle: 'Project #4B: Save & Shield',
    tagline: 'Upgrade your Kingdom Game with JSON file Save/Load and crash-proof try/except input validation!',
    isProject: true,
    learn: {
      analogyTitle: 'Adding a Memory Card to Your Game Console',
      analogyText:
        'A true video game never crashes if you press the wrong button, and it lets you <strong>Save &amp; Load</strong> your progress! Using Python\'s <code>json</code> module + <code>with open()</code> + <code>try/except</code>, we turn our Kingdom script into a bulletproof game!',
      explanation: [
        'Python\'s built-in <code>json</code> module converts a dictionary straight into saveable text with <code>json.dump(kingdom, f)</code> and loads it right back into a Python dictionary with <code>json.load(f)</code>!',
        'Wrap loading inside <code>if os.path.exists(filename):</code> and <code>try/except</code> so even a corrupted or missing save file never crashes the game.',
        'Wrap user menu input inside a <code>while True: try: ... except ValueError:</code> helper so typing letters when a number is expected politely asks again!'
      ],
      syntaxLabel: 'Saving & Loading a Game Dictionary with JSON',
      syntaxCode: `import json, os

def save_game(state, path="kingdom_save.json"):
    with open(path, "w") as f:
        json.dump(state, f)

def load_game(path="kingdom_save.json"):
    if not os.path.exists(path):
        return None
    try:
        with open(path, "r") as f:
            return json.load(f)
    except Exception:
        return None`,
      localLabNote:
        '<strong>📁 Browser Virtual Files vs. VSCode Local Files:</strong> When you run this code in the browser, files like <code>kingdom_save.json</code> are saved inside your session\'s <strong>virtual in-memory file system</strong>—they persist across runs while this tab stays open (look for the <code>📁 files</code> badge in the Terminal header!), and clear when you refresh the page. Click <strong>📋 Copy</strong> and run in <strong>VSCode</strong> to save real permanent <code>.json</code> files on your computer!',
      takeaways: [
        '<code>json.dump(dict, file)</code> saves a Python dictionary to disk cleanly.',
        '<code>json.load(file)</code> restores the exact dictionary with integers intact!',
        'Always guard file loads and user inputs with <code>os.path.exists()</code> and <code>try/except</code>.'
      ]
    },
    explore: {
      intro:
        'Run this Save/Load Kingdom upgrade TWICE! On Run #1, make a choice and save. On Run #2, watch it automatically detect and load your saved kingdom!',
      starterCode: `import json
import os

SAVE_FILE = "kingdom_save.json"

def load_kingdom():
    if os.path.exists(SAVE_FILE):
        try:
            with open(SAVE_FILE, "r") as f:
                data = json.load(f)
                print("💾 Loaded saved kingdom!")
                return data
        except Exception:
            print("⚠️ Save file damaged; starting fresh.")
    return {"year": 1, "gold": 100, "food": 60, "happiness": 75}

def save_kingdom(k):
    with open(SAVE_FILE, "w") as f:
        json.dump(k, f)
    print("💾 Kingdom saved to", SAVE_FILE)

def ask_choice():
    while True:
        try:
            c = int(input("Pick action [1] Buy Food  [2] Tax  [3] Save & Quit: "))
            if c in (1, 2, 3):
                return c
            print("Please enter 1, 2, or 3.")
        except ValueError:
            print("⚠️ Numbers only! Try again.")

k = load_kingdom()
print("Current Stats:", k)
choice = ask_choice()
if choice == 1:
    k["gold"] -= 20
    k["food"] += 30
    k["year"] += 1
elif choice == 2:
    k["gold"] += 30
    k["happiness"] -= 10
    k["year"] += 1
save_kingdom(k)
print("Updated Stats:", k)
`,
      tryIdeas: [
        'Try typing <code>"hello"</code> at the prompt—notice how <code>try/except ValueError</code> keeps it crash-free!',
        'Run the script a second time to verify your Year and Gold persisted!'
      ]
    },
    practice: {
      title: 'Implement Save, Load & Safe Number Input',
      instructions:
        'Build <code>save_state(state, filename)</code>, <code>load_state(filename, default_state)</code>, and <code>parse_menu_choice(text)</code> so our Kingdom Game is 100% crash-proof!',
      requirements: [
        '<code>save_state(state, filename)</code> saves dictionary <code>state</code> as JSON using <code>with open(filename, "w")</code> and <code>json.dump()</code>',
        '<code>load_state(filename, default_state)</code> returns the loaded JSON dict if the file exists and is valid JSON; otherwise returns <code>default_state</code>',
        '<code>parse_menu_choice(text)</code> tries <code>int(text)</code> inside <code>try/except ValueError</code> and returns the integer if it is 1, 2, or 3; otherwise returns <code>None</code>'
      ],
      starterCode: `import json
import os

def save_state(state, filename):
    pass

def load_state(filename, default_state):
    pass

def parse_menu_choice(text):
    pass

sample = {"year": 4, "gold": 250}
save_state(sample, "my_kingdom.json")
print("Loaded:", load_state("my_kingdom.json", {"year": 1}))
print("Parse '2':", parse_menu_choice("2"), "| Parse 'abc':", parse_menu_choice("abc"))
`,
      hints: [
        'In <code>save_state</code>: <code>with open(filename, "w") as f: json.dump(state, f)</code>.',
        'In <code>load_state</code>: check <code>if not os.path.exists(filename): return default_state</code>, then wrap <code>json.load(f)</code> in <code>try/except</code>.',
        'In <code>parse_menu_choice</code>: <code>try: val = int(text); return val if val in (1, 2, 3) else None except ValueError: return None</code>.'
      ],
      solution: `import json
import os

def save_state(state, filename):
    with open(filename, "w") as f:
        json.dump(state, f)

def load_state(filename, default_state):
    if not os.path.exists(filename):
        return default_state
    try:
        with open(filename, "r") as f:
            return json.load(f)
    except Exception:
        return default_state

def parse_menu_choice(text):
    try:
        val = int(text)
        if val in (1, 2, 3):
            return val
        return None
    except ValueError:
        return None

sample = {"year": 4, "gold": 250}
save_state(sample, "my_kingdom.json")
print("Loaded:", load_state("my_kingdom.json", {"year": 1}))
print("Parse '2':", parse_menu_choice("2"), "| Parse 'abc':", parse_menu_choice("abc"))`,
      check: {
        requireCodePatterns: [
          { pattern: 'import\\s+json', message: 'Import the json module.' },
          { pattern: '\\btry\\s*:', message: 'Use try/except to crash-proof loading and parsing!' }
        ],
        testCode: `
save_state({"year": 7, "gold": 999}, "test_save_24.json")
loaded = load_state("test_save_24.json", {"year": 1})
assert loaded == {"year": 7, "gold": 999}, f"Loaded wrong data: {loaded}"
fallback = load_state("does_not_exist_999.json", {"year": 1})
assert fallback == {"year": 1}, "Missing file should return default_state."
assert parse_menu_choice("2") == 2
assert parse_menu_choice("9") is None
assert parse_menu_choice("banana") is None
`,
        successMessage: '🏆 Stage 4 Complete! Your Kingdom Save/Load & validation system is totally bulletproof!'
      }
    },
    quiz: [
      {
        question: 'Why is JSON great for saving a Python dictionary to a file?',
        options: [
          'JSON preserves keys, strings, numbers, and lists cleanly and loads right back into a Python dict!',
          'JSON makes the file invisible.',
          'JSON automatically draws graphics.',
          'JSON only works for numbers.'
        ],
        correctIndex: 0,
        explanation: 'json.dump() and json.load() convert seamlessly between Python dicts/lists and text files!'
      },
      {
        question: 'What should load_state() do if no save file exists yet?',
        options: [
          'Crash with FileNotFoundError.',
          'Return a clean default starting kingdom state!',
          'Loop forever.',
          'Exit Python immediately.'
        ],
        correctIndex: 1,
        explanation: 'Returning a fresh default state lets first-time players jump right into the game smoothly.'
      }
    ]
  }
];
