// Stage 2: Loops & Creative Randomness (Lessons 7-12)

export const STAGE_2_LESSONS = [
  {
    id: 7,
    stage: 2,
    title: 'The Power of Repetition I',
    shortTitle: 'for Loops & range()',
    tagline: 'Repeat actions dozens or thousands of times automatically with for loops and accumulators!',
    isProject: false,
    learn: {
      analogyTitle: 'The Piggy Bank & Track Runner',
      analogyText:
        'A <code>for</code> loop is like running laps around a track: "Run 5 laps!" An <strong>accumulator</strong> is like a piggy bank sitting next to the track—every lap you drop coins into <code>total = total + coins</code>.',
      explanation: [
        'Instead of writing <code>print()</code> 100 times by hand, use a <code>for</code> loop with <code>range()</code>!',
        '<code>range(5)</code> generates <code>0, 1, 2, 3, 4</code> (5 numbers, stopping right before 5).',
        '<code>range(start, stop, step)</code> lets you start anywhere and skip-count—for example, <code>range(1, 11)</code> counts 1 through 10, and <code>range(2, 11, 2)</code> counts even numbers: <code>2, 4, 6, 8, 10</code>!'
      ],
      syntaxLabel: 'for Loop & Accumulator Pattern',
      syntaxCode: `# Count from 1 to 5
for num in range(1, 6):
    print(f"Lap #{num}")

# Accumulator: Add up 1 + 2 + 3 + 4 + 5
total = 0
for n in range(1, 6):
    total += n   # Same as total = total + n
print("Total sum:", total)`,
      takeaways: [
        '<code>range(1, 11)</code> stops BEFORE 11, giving 1 through 10.',
        'Start an accumulator variable at <code>total = 0</code> BEFORE the loop.',
        '<code>total += n</code> is a handy shortcut for <code>total = total + n</code>.'
      ]
    },
    explore: {
      intro:
        'Run this Rocket Countdown and Coin Collector loop! Watch how <code>range(5, 0, -1)</code> counts backward.',
      starterCode: `# Rocket Countdown using step = -1
for sec in range(5, 0, -1):
    print(f"T-minus {sec}...")
print("🚀 Liftoff!")

# Coin Accumulator: Earn 10 coins per level for 5 levels
total_coins = 0
for level in range(1, 6):
    total_coins += level * 10
    print(f"After Level {level}: {total_coins} coins")
`,
      tryIdeas: [
        'Change the countdown to start from <code>10</code>.',
        'Print the 7 times table: loop <code>i</code> in <code>range(1, 11)</code> and print <code>7 * i</code>.'
      ]
    },
    practice: {
      title: 'Sum of Even Numbers',
      instructions:
        'Use a <code>for</code> loop and an accumulator variable named <code>total</code> to add up all the even numbers from <code>2</code> to <code>20</code> (inclusive), then print <code>total</code>.',
      requirements: [
        'Use a <code>for</code> loop with <code>range()</code>',
        'Store the sum in a variable called <code>total</code> (should equal <code>110</code>)',
        'Print <code>total</code> at the end'
      ],
      starterCode: `# Add up 2 + 4 + 6 + ... + 20 using a for loop!
total = 0

# Write your for loop below:


print("Sum of evens:", total)
`,
      hints: [
        '<code>range(2, 21, 2)</code> generates <code>2, 4, 6, ..., 20</code>!',
        'Inside the loop write: <code>total += num</code> (indented 4 spaces).'
      ],
      solution: `total = 0
for num in range(2, 21, 2):
    total += num

print("Sum of evens:", total)`,
      check: {
        requireCodePatterns: [
          { pattern: '\\bfor\\b', message: 'Use a for loop to calculate the sum!' },
          { pattern: 'range\\s*\\(', message: 'Use range() inside your for loop.' }
        ],
        stdoutContains: ['110'],
        testCode: `assert total == 110, f"The sum of evens 2..20 should be 110, got {total}"`,
        successMessage: 'Loop power unlocked! 2 + 4 + ... + 20 = 110!'
      }
    },
    quiz: [
      {
        question: 'Which numbers does range(1, 5) produce?',
        options: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '1, 2, 3, 4', '1, 3, 5'],
        correctIndex: 2,
        explanation: 'range(start, stop) includes start (1) and stops right before stop (5).'
      },
      {
        question: 'Where should you set total = 0 when using the accumulator pattern?',
        options: [
          'Inside the for loop',
          'Before the for loop starts',
          'After the for loop finishes',
          'You never need to set total = 0'
        ],
        correctIndex: 1,
        explanation: 'Set total = 0 before the loop—if you put it inside, it resets to 0 every single turn!'
      }
    ]
  },

  {
    id: 8,
    stage: 2,
    title: 'The Power of Repetition II',
    shortTitle: 'while Loops & break',
    tagline: 'Keep looping until a condition changes, build "stop" sentinel loops, and escape with break!',
    isProject: false,
    learn: {
      analogyTitle: 'Video Game "Keep Playing?" Screen',
      analogyText:
        'A <code>for</code> loop is great when you know the exact number of laps (like 10). A <code>while</code> loop is for when you DON\'T know how long something will last—like "keep playing <strong>while</strong> the player has lives left" or "keep asking for snacks until they type <code>stop</code>"!',
      explanation: [
        'A <code>while</code> loop repeats as long as its condition stays <code>True</code>.',
        '<strong>Watch Out for Infinite Loops:</strong> Always update your counter (e.g., <code>count += 1</code>) or give the user a way to exit with <code>break</code>!',
        'A <strong>sentinel loop</strong> uses a special magic word (like <code>"stop"</code> or <code>"quit"</code>) to break out of a <code>while True:</code> loop cleanly.'
      ],
      syntaxLabel: 'Counter while Loop & Sentinel break Loop',
      syntaxCode: `# Counter while loop
energy = 3
while energy > 0:
    print(f"Running! Energy left: {energy}")
    energy -= 1

# Sentinel loop using break (note .lower()!)
while True:
    cmd = input("Type a command (or 'stop'): ").lower()
    if cmd == "stop":
        print("Goodbye!")
        break
    print(f"Executing: {cmd}")`,
      proTip:
        '<strong>💡 Pro Tip — Case-Insensitive Sentinel Words:</strong> Users often type <code>"Stop"</code> or <code>"STOP"</code> by accident! Adding <code>.lower()</code> onto <code>input("...").lower()</code> turns any capitalization into lowercase <code>"stop"</code> so your <code>if cmd == "stop":</code> check works every single time.',
      takeaways: [
        'Use <code>while</code> when you don\'t know ahead of time how many repeats you need.',
        '<code>break</code> immediately jumps out of the loop.',
        'Always make sure a <code>while</code> loop can eventually stop!',
        'Chain <code>.lower()</code> onto <code>input()</code> so typing <code>"Stop"</code> or <code>"STOP"</code> still triggers your sentinel <code>break</code>.'
      ]
    },
    explore: {
      intro:
        'Try this Magic Password Vault! It keeps asking until you enter the secret word <code>"python"</code> (or type <code>"quit"</code>).',
      starterCode: `# Secret Vault Door
attempts = 0

while True:
    guess = input("Enter secret password (hint: python): ").lower()
    attempts += 1
    if guess == "python":
        print(f"🔓 Vault unlocked in {attempts} tries!")
        break
    elif guess == "quit":
        print("🚪 Leaving the vault.")
        break
    else:
        print("❌ Wrong password, try again!")
`,
      tryIdeas: [
        'Test typing a wrong password twice, then type <code>python</code>.',
        'Add a maximum of 3 attempts: if <code>attempts == 3</code>, print <code>"Alarm triggered!"</code> and <code>break</code>.'
      ]
    },
    practice: {
      title: 'Backpack Item Counter (Sentinel Loop)',
      instructions:
        'Write a <code>while</code> loop that asks the user to type items to pack until they type <code>"stop"</code>. Count how many items were packed (do NOT count <code>"stop"</code>!) and print the final count.',
      requirements: [
        'Start with <code>count = 0</code>',
        'Use a <code>while</code> loop calling <code>input("Item: ")</code>',
        'When the user types <code>"stop"</code>, use <code>break</code> to exit',
        'Otherwise add 1 to <code>count</code>',
        'After the loop, print <code>f"Packed {count} items!"</code>'
      ],
      starterCode: `# Pack items until the user types "stop"
count = 0

while True:
    item = input("Item: ")
    # Check if item == "stop" to break, otherwise add 1 to count:


print(f"Packed {count} items!")
`,
      hints: [
        'Inside the loop: <code>if item == "stop": break</code>.',
        'Right after that <code>if</code>, add <code>count += 1</code>.'
      ],
      solution: `count = 0

while True:
    item = input("Item: ")
    if item == "stop":
        break
    count += 1

print(f"Packed {count} items!")`,
      check: {
        mockInputs: ['water', 'map', 'flashlight', 'stop'],
        requireCodePatterns: [
          { pattern: '\\bwhile\\b', message: 'Use a while loop!' },
          { pattern: '\\bbreak\\b', message: 'Use break to stop when "stop" is typed.' }
        ],
        stdoutContains: ['3'],
        testCode: `assert count == 3, f"Expected count == 3 for 3 items before 'stop', got {count}"`,
        successMessage: 'Awesome sentinel loop! Your backpack packed 3 items and stopped right on cue!'
      }
    },
    quiz: [
      {
        question: 'What does the break keyword do inside a while loop?',
        options: [
          'Crashes the program with an error.',
          'Pauses the loop for 1 second.',
          'Immediately exits the loop and moves to the code after it.',
          'Restarts the loop from the beginning.'
        ],
        correctIndex: 2,
        explanation: 'break exits the current loop immediately!'
      },
      {
        question: 'What happens if x = 1 and you write while x < 5: print(x) without changing x?',
        options: [
          'It prints 1, 2, 3, 4.',
          'It creates an infinite loop because x < 5 stays True forever!',
          'It prints nothing.',
          'It prints 5.'
        ],
        correctIndex: 1,
        explanation: 'Without updating x (like x += 1), the condition x < 5 never becomes False.'
      }
    ]
  },

  {
    id: 9,
    stage: 2,
    title: 'Turtle Graphics & Loop Art',
    shortTitle: 'Turtle Loop Art',
    tagline: 'Command a robotic pen turtle to draw squares, polygons, stars, and colorful rainbow spirals!',
    isProject: false,
    visualMode: 'turtle',
    labBadge: '🐢 Live Canvas + VSCode Ready',
    learn: {
      analogyTitle: 'A Robotic Pen on Graph Paper',
      analogyText:
        'Imagine a tiny robotic turtle holding a colored marker on paper. You tell it <code>forward(100)</code> to walk and draw, <code>right(90)</code> to spin 90 degrees, and wrap those steps in a <code>for</code> loop to draw jaw-dropping geometric art!',
      explanation: [
        'Python\'s built-in <code>turtle</code> module turns math and loops into visual art! Right here in your browser, we built a <strong>Live Turtle Canvas</strong> so you can watch your turtle draw immediately—and your exact same code also runs in VSCode!',
        '<strong>Polygon Magic Formula:</strong> To draw any regular shape with <code>sides</code> corners, repeat <code>sides</code> times and turn by <code>360 / sides</code> degrees!',
        '• Square (4 sides): turn <code>360 / 4 = 90°</code><br/>• Hexagon (6 sides): turn <code>360 / 6 = 60°</code><br/>• 5-Point Star: repeat 5 times and turn <code>144°</code>!'
      ],
      syntaxLabel: 'Drawing a Square with a for Loop',
      syntaxCode: `import turtle

t = turtle.Turtle()
t.color("dodgerblue")
t.pensize(3)

for i in range(4):
    t.forward(100)
    t.right(90)`,
      localLabNote:
        '<strong>🐢 Browser Canvas + VSCode Tip:</strong> Click <strong>▶ Run Code</strong> to watch your art animate live right here! Want to run it on your desktop too? Click <strong>📋 Copy</strong>, paste into VSCode, and add <code>turtle.done()</code> at the bottom.',
      takeaways: [
        '<code>t.forward(dist)</code> moves forward drawing a line; <code>t.right(deg)</code> / <code>t.left(deg)</code> turns.',
        'Turn angle for any polygon = <code>360 / number_of_sides</code>.',
        'Changing length slightly each loop turn (e.g., <code>i * 4</code>) creates hypnotic spirals!'
      ]
    },
    explore: {
      intro:
        'Run this Rainbow Spiral Generator! Watch how just 8 lines of code + a <code>for</code> loop create colorful spiral art on the Turtle Canvas!',
      starterCode: `import turtle

screen = turtle.Screen()
screen.bgcolor("#0f172a")

t = turtle.Turtle()
t.pensize(2)
colors = ["#38bdf8", "#a78bfa", "#f472b6", "#fbbf24", "#4ade80", "#fb7185"]

# Draw a 36-step neon spiral!
for i in range(36):
    t.pencolor(colors[i % len(colors)])
    t.forward(i * 4 + 10)
    t.right(61)
`,
      tryIdeas: [
        'Change <code>t.right(61)</code> to <code>t.right(91)</code> for a square spiral, or <code>t.right(144)</code> for a star spiral!',
        'Try changing <code>range(36)</code> to <code>range(60)</code>.',
        'Change <code>screen.bgcolor("#0f172a")</code> to <code>"white"</code>.'
      ]
    },
    practice: {
      title: 'Draw a Golden 5-Point Star or Hexagon',
      instructions:
        'Use <code>import turtle</code> and a <code>for</code> loop to draw a colorful shape with at least <strong>5 sides</strong> (such as a 5-point star turning 144°, or a 6-sided hexagon turning 60°)!',
      requirements: [
        'Import <code>turtle</code> and create a turtle (e.g., <code>t = turtle.Turtle()</code>)',
        'Set a pen color (e.g., <code>t.color("gold")</code> or <code>"purple"</code>)',
        'Use a <code>for</code> loop with <code>range()</code> that draws at least 5 line segments using <code>forward()</code> and <code>right()</code> or <code>left()</code>'
      ],
      starterCode: `import turtle

t = turtle.Turtle()
t.pensize(3)
t.color("purple")

# Draw a 5-point star (5 sides, turn 144) OR a hexagon (6 sides, turn 60):
`,
      hints: [
        'For a 5-point star: loop <code>for i in range(5):</code>, then <code>t.forward(120)</code> and <code>t.right(144)</code>.',
        'For a hexagon: loop <code>for i in range(6):</code>, then <code>t.forward(80)</code> and <code>t.right(60)</code>.'
      ],
      solution: `import turtle

t = turtle.Turtle()
t.pensize(3)
t.color("darkorange")

for i in range(5):
    t.forward(120)
    t.right(144)`,
      check: {
        requireCodePatterns: [
          { pattern: 'import\\s+turtle', message: 'Remember to import turtle!' },
          { pattern: '\\bfor\\b', message: 'Use a for loop so you do not repeat lines manually.' }
        ],
        minTurtleLines: 5,
        successMessage: '🎨 Masterpiece! Your turtle drew a crisp geometric shape using a loop!'
      }
    },
    quiz: [
      {
        question: 'To draw a regular triangle (3 equal sides), how many degrees should the turtle turn at each corner?',
        options: ['60 degrees', '90 degrees', '120 degrees', '180 degrees'],
        correctIndex: 2,
        explanation: 'Using the 360 / sides rule: 360 / 3 = 120 degrees!'
      },
      {
        question: 'What happens if you call t.penup() before t.forward(100)?',
        options: [
          'The turtle draws a thicker line.',
          'The turtle moves forward without leaving a mark on the canvas.',
          'The turtle erases the screen.',
          'The turtle turns upside down.'
        ],
        correctIndex: 1,
        explanation: 'penup() lifts the marker off the paper so you can move to a new spot cleanly.'
      }
    ]
  },

  {
    id: 10,
    stage: 2,
    title: 'Playing with Text — Strings',
    shortTitle: 'Strings & Slicing',
    tagline: 'Transform text with .upper()/.lower(), measure with len(), and slice secret codes!',
    isProject: false,
    learn: {
      analogyTitle: 'A Letter Bead Bracelet',
      analogyText:
        'A Python string is like a bracelet made of numbered letter beads. The very first bead is always numbered <strong><code>0</code></strong> (not 1!). You can grab one bead with <code>word[0]</code>, the last bead with <code>word[-1]</code>, or snip out a whole section with slicing <code>word[0:4]</code>!',
      explanation: [
        'Strings come packed with awesome built-in tools (called <strong>methods</strong>): <code>.upper()</code> shouts in ALL CAPS, <code>.lower()</code> whispers in lowercase, and <code>.strip()</code> trims accidental spaces.',
        '<code>len(word)</code> counts how many characters are in a string.',
        '<strong>Slicing</strong> <code>word[start:stop]</code> grabs characters from <code>start</code> up to (but not including) <code>stop</code>. Bonus secret trick: <code>word[::-1]</code> reverses the entire string!'
      ],
      syntaxLabel: 'String Methods, Indexing & Slicing',
      syntaxCode: `hero = "Spider-Man"
print(hero.upper())     # SPIDER-MAN
print(hero.lower())     # spider-man
print(len(hero))        # 10
print(hero[0])          # S  (first letter!)
print(hero[-1])         # n  (last letter!)
print(hero[0:6])        # Spider
print(hero[::-1])       # naM-redipS`,
      takeaways: [
        'Indexing ALWAYS starts at <code>0</code>! Negative index <code>-1</code> grabs the last character.',
        '<code>word[start:end]</code> slices from <code>start</code> up to <code>end - 1</code>.',
        '<code>.lower()</code> is super helpful for comparing user input like <code>"YES"</code> or <code>"yes"</code>.'
      ]
    },
    explore: {
      intro:
        'Run this Secret Spy Codename Generator to see indexing, slicing, <code>len()</code>, and palindrome reversal in action!',
      starterCode: `# Spy Codename & Palindrome Lab
word = input("Enter a cool word (like 'racecar' or 'python'): ")

clean = word.strip().lower()
reversed_word = clean[::-1]

print(f"UPPERCASE: {clean.upper()}")
print(f"Length: {len(clean)} letters")
print(f"First letter: {clean[0]} | Last letter: {clean[-1]}")
print(f"First 3 letters: {clean[0:3]}")
print(f"Reversed: {reversed_word}")

if clean == reversed_word:
    print("✨ Woah! That word is a PALINDROME!")
`,
      tryIdeas: [
        'Try entering <code>level</code> or <code>kayak</code> to trigger the Palindrome detector!',
        'Try slicing the last 3 letters with <code>clean[-3:]</code>.'
      ]
    },
    practice: {
      title: 'Secret Agent Badge Formatter',
      instructions:
        'Given a variable <code>agent = "  nova star  "</code>, clean it up and extract key string parts!',
      requirements: [
        'Create <code>clean_name = agent.strip().upper()</code> (becomes <code>"NOVA STAR"</code>)',
        'Create <code>initials</code> containing the first letter of <code>clean_name</code> (<code>"N"</code>)',
        'Create <code>first_word</code> by slicing the first 4 characters of <code>clean_name</code> (<code>"NOVA"</code>)',
        'Create <code>name_length = len(clean_name)</code>',
        'Print <code>clean_name</code> and <code>first_word</code>'
      ],
      starterCode: `agent = "  nova star  "

# 1. Strip spaces and convert to UPPERCASE
clean_name = ""

# 2. Grab index 0, slice first 4 letters, and measure length
initials = ""
first_word = ""
name_length = 0

print("Agent:", clean_name)
print("Code:", first_word, "| Initial:", initials, "| Length:", name_length)
`,
      hints: [
        '<code>clean_name = agent.strip().upper()</code> removes outer spaces and capitalizes everything.',
        'Use <code>clean_name[0]</code> for <code>initials</code> and <code>clean_name[0:4]</code> for <code>first_word</code>.'
      ],
      solution: `agent = "  nova star  "

clean_name = agent.strip().upper()
initials = clean_name[0]
first_word = clean_name[0:4]
name_length = len(clean_name)

print("Agent:", clean_name)
print("Code:", first_word, "| Initial:", initials, "| Length:", name_length)`,
      check: {
        testCode: `
assert clean_name == "NOVA STAR", f"clean_name should be 'NOVA STAR', got {clean_name!r}"
assert initials == "N", f"initials should be 'N', got {initials!r}"
assert first_word == "NOVA", f"first_word should be 'NOVA', got {first_word!r}"
assert name_length == 9, f"name_length should be 9, got {name_length}"
`,
        successMessage: 'Top Secret clearance granted! You nailed string methods, indexing, and slicing!'
      }
    },
    quiz: [
      {
        question: 'If text = "Python", what does text[1] return?',
        options: ['"P"', '"y"', '"t"', '"n"'],
        correctIndex: 1,
        explanation: 'Index 0 is "P", so index 1 is "y"!'
      },
      {
        question: 'If text = "Coding", what does text[0:4] return?',
        options: ['"Codin"', '"Codi"', '"oding"', '"Cod"'],
        correctIndex: 1,
        explanation: 'Slicing [0:4] includes indices 0, 1, 2, and 3 ("C", "o", "d", "i"), stopping before 4.'
      }
    ]
  },

  {
    id: 11,
    stage: 2,
    title: 'Adding Surprises — The random Module',
    shortTitle: 'The random Module',
    tagline: 'Roll digital dice, flip coins, and pick surprise loot using random.randint() and random.choice()!',
    isProject: false,
    learn: {
      analogyTitle: 'The Digital Dice Bag',
      analogyText:
        'Video games would be boring if the exact same thing happened every single time! Importing Python\'s <code>random</code> module is like pulling a bag of magic dice and a prize wheel out of your backpack.',
      explanation: [
        'At the top of your file, write <code>import random</code> to unlock Python\'s randomness toolkit.',
        '<code>random.randint(1, 6)</code> picks a random whole number from 1 to 6—and unlike <code>range()</code>, it <strong>INCLUDES</strong> both endpoints!',
        '<code>random.choice(items)</code> picks one random element from a list of choices like <code>["Rock", "Paper", "Scissors"]</code>.'
      ],
      syntaxLabel: 'Using random.randint() & random.choice()',
      syntaxCode: `import random

die_roll = random.randint(1, 6)
print(f"🎲 You rolled a {die_roll}!")

loot_box = ["Wooden Sword", "Health Potion", "Golden Crown"]
prize = random.choice(loot_box)
print(f"🎁 You found: {prize}!")`,
      takeaways: [
        'Always write <code>import random</code> at the top before using random functions.',
        '<code>random.randint(a, b)</code> includes BOTH <code>a</code> and <code>b</code>.',
        '<code>random.choice(my_list)</code> randomly selects one item from a list.'
      ]
    },
    explore: {
      intro:
        'Run this Mini Rock-Paper-Scissors & Dice Roller multiple times—notice how the computer surprises you every single run!',
      starterCode: `import random

# 1. Roll two 6-sided dice!
d1 = random.randint(1, 6)
d2 = random.randint(1, 6)
print(f"🎲 Dice roll: {d1} + {d2} = {d1 + d2}")
if d1 == d2:
    print("✨ DOUBLES! Bonus turn!")

# 2. Computer picks a random move
moves = ["Rock", "Paper", "Scissors"]
cpu_move = random.choice(moves)
print(f"🤖 Computer chose: {cpu_move}")
`,
      tryIdeas: [
        'Run the code 4 times in a row to see if you roll DOUBLES!',
        'Add a 20-sided RPG die roll with <code>random.randint(1, 20)</code>.'
      ]
    },
    practice: {
      title: 'Treasure Chest & Lucky Number Generator',
      instructions:
        'Use the <code>random</code> module to generate a lucky number between 1 and 100 and pick a random treasure from a list.',
      requirements: [
        'Import <code>random</code>',
        'Create <code>lucky_num = random.randint(1, 100)</code>',
        'Create a list <code>treasures = ["Ruby", "Sapphire", "Emerald", "Diamond"]</code>',
        'Pick one item with <code>found = random.choice(treasures)</code>',
        'Print both <code>lucky_num</code> and <code>found</code>'
      ],
      starterCode: `import random

treasures = ["Ruby", "Sapphire", "Emerald", "Diamond"]

# Generate lucky_num (1 to 100) and pick a random treasure:
lucky_num = 0
found = ""

print(f"Lucky Number: {lucky_num}")
print(f"Treasure Found: {found}")
`,
      hints: [
        'Use <code>lucky_num = random.randint(1, 100)</code>.',
        'Use <code>found = random.choice(treasures)</code>.'
      ],
      solution: `import random

treasures = ["Ruby", "Sapphire", "Emerald", "Diamond"]
lucky_num = random.randint(1, 100)
found = random.choice(treasures)

print(f"Lucky Number: {lucky_num}")
print(f"Treasure Found: {found}")`,
      check: {
        requireCodePatterns: [
          { pattern: 'import\\s+random', message: 'Remember to import random!' },
          { pattern: 'random\\.randint', message: 'Use random.randint(1, 100) for lucky_num.' },
          { pattern: 'random\\.choice', message: 'Use random.choice(treasures) for found.' }
        ],
        testCode: `
assert isinstance(lucky_num, int) and 1 <= lucky_num <= 100, "lucky_num must be between 1 and 100."
assert found in treasures, "found must be chosen from the treasures list."
`,
        successMessage: '🎲 Lucky roll! You are ready to build a real randomized game in Lesson 12!'
      }
    },
    quiz: [
      {
        question: 'Which numbers can random.randint(1, 3) return?',
        options: ['1 or 2 only', '0, 1, or 2', '1, 2, or 3', 'Any decimal between 1 and 3'],
        correctIndex: 2,
        explanation: 'randint(1, 3) includes BOTH 1 and 3, so it can return 1, 2, or 3.'
      },
      {
        question: 'Which function picks a random item from ["Cat", "Dog", "Fox"]?',
        options: [
          'random.randint(["Cat", "Dog", "Fox"])',
          'random.choice(["Cat", "Dog", "Fox"])',
          'random.pick(["Cat", "Dog", "Fox"])',
          'choice.random(["Cat", "Dog", "Fox"])'
        ],
        correctIndex: 1,
        explanation: 'random.choice(list_name) returns one randomly picked element from the list.'
      }
    ]
  },

  {
    id: 12,
    stage: 2,
    title: '[Project #1] Advanced Number Guessing Game',
    shortTitle: 'Project #1: Guessing Game',
    tagline: 'Build a complete playable game with custom bounds, limited lives, high/low hints, and replay!',
    isProject: true,
    learn: {
      analogyTitle: 'Putting All Your Stage 2 LEGO Bricks Together',
      analogyText:
        'You now have every piece needed for a real arcade game: <code>random.randint()</code> picks the secret number, <code>while</code> loops give limited chances and let players replay, and <code>if/elif/else</code> gives smart "Too High!" / "Too Low!" hints!',
      explanation: [
        'In <strong>Project #1</strong>, we combine <code>input()</code>, <code>int()</code>, <code>random</code>, <code>while</code> loops, counters, and <code>if/elif/else</code> into an <strong>Advanced Number Guessing Game</strong>!',
        'How the game loop works:',
        '1. Ask the player for a <code>low</code> and <code>high</code> number.<br/>2. Generate <code>secret = random.randint(low, high)</code>.<br/>3. Give the player <code>chances</code> (e.g., 5 tries) inside a <code>while</code> loop.<br/>4. Tell them <code>"Too low!"</code>, <code>"Too high!"</code>, or <code>"You win!"</code> (and <code>break</code>!).<br/>5. Ask if they want to play again!'
      ],
      syntaxLabel: 'Core Guessing Loop Blueprint',
      syntaxCode: `secret = random.randint(low, high)
chances = 5

while chances > 0:
    guess = int(input(f"Guess ({chances} left): "))
    if guess == secret:
        print("🎉 You got it!")
        break
    elif guess < secret:
        print("⬆️ Too low!")
    else:
        print("⬇️ Too high!")
    chances -= 1`,
      takeaways: [
        'Use an outer <code>while play_again == "yes":</code> loop to support replaying.',
        'Track <code>won = False</code> so you know whether to reveal the secret number if chances hit 0.',
        'Always test winning, losing, and replaying!'
      ]
    },
    explore: {
      intro:
        'Play the full finished demo of the Advanced Number Guessing Game! Run it, choose your bounds (like 1 to 20), and try to beat the computer in 5 tries.',
      starterCode: `import random

print("🎯 === ADVANCED NUMBER GUESSING GAME ===")
play_again = "yes"

while play_again == "yes":
    low = int(input("Lowest number (e.g. 1): "))
    high = int(input("Highest number (e.g. 20): "))
    secret = random.randint(low, high)
    chances = 5
    won = False

    print(f"I picked a number between {low} and {high}. You have {chances} tries!")

    while chances > 0:
        guess = int(input(f"Your guess ({chances} left): "))
        if guess == secret:
            print("🏆 BOOM! You guessed the secret number!")
            won = True
            break
        elif guess < secret:
            print("⬆️ Too low! Try higher.")
        else:
            print("⬇️ Too high! Try lower.")
        chances -= 1

    if not won:
        print(f"😢 Out of chances! The secret number was {secret}.")

    play_again = input("Play again? (yes/no): ").strip().lower()

print("Thanks for playing!")
`,
      tryIdeas: [
        'Play a full round in the Terminal!',
        'Add a Difficulty Mode: Easy = 8 chances, Hard = 4 chances!',
        'Track and print how many total games the player has won.'
      ]
    },
    practice: {
      title: 'Build Your Guessing Engine (With Custom Bounds & Chances)',
      instructions:
        'Complete the guessing game engine below! For automated verification, keep <code>secret = random.randint(low, high)</code> so when the player picks bounds <code>10</code> to <code>10</code>, the secret is guaranteed to be 10 and your hints/win logic can be tested cleanly!',
      requirements: [
        'Read <code>low = int(input("Low: "))</code> and <code>high = int(input("High: "))</code>',
        'Pick <code>secret = random.randint(low, high)</code> and start with <code>chances = 3</code>',
        'Loop <code>while chances > 0:</code> asking for <code>guess = int(input("Guess: "))</code>',
        'Print <code>"Too low"</code> if <code>guess < secret</code>, <code>"Too high"</code> if <code>guess > secret</code>, and <code>"You win"</code> + <code>break</code> if <code>guess == secret</code>',
        'Decrease <code>chances -= 1</code> after a wrong guess'
      ],
      starterCode: `import random

low = int(input("Low: "))
high = int(input("High: "))
secret = random.randint(low, high)
chances = 3

# Write your while loop with Too low / Too high / You win logic:
`,
      hints: [
        'Inside <code>while chances > 0:</code>, read <code>guess = int(input("Guess: "))</code>.',
        'Check <code>if guess == secret: print("You win!"); break</code>, then <code>elif guess < secret: print("Too low")</code>, then <code>else: print("Too high")</code>, then <code>chances -= 1</code>.'
      ],
      solution: `import random

low = int(input("Low: "))
high = int(input("High: "))
secret = random.randint(low, high)
chances = 3

while chances > 0:
    guess = int(input("Guess: "))
    if guess == secret:
        print("You win!")
        break
    elif guess < secret:
        print("Too low")
    else:
        print("Too high")
    chances -= 1`,
      check: {
        mockInputs: ['10', '10', '5', '15', '10'],
        requireCodePatterns: [
          { pattern: 'random\\.randint', message: 'Use random.randint(low, high) to pick secret.' },
          { pattern: '\\bwhile\\b', message: 'Use a while loop for the player chances.' }
        ],
        stdoutContains: ['Too low', 'Too high', 'You win'],
        successMessage: '🏆 Project #1 Complete! Your guessing game handled low hints, high hints, and victory!'
      }
    },
    quiz: [
      {
        question: 'In a guessing game, why do we put break inside `if guess == secret:`?',
        options: [
          'To make the computer pick a new number immediately.',
          'To stop asking for more guesses once the player has already won!',
          'To give the player negative chances.',
          'To delete the secret variable.'
        ],
        correctIndex: 1,
        explanation: 'Once the player wins, break exits the loop right away so it stops asking for guesses.'
      },
      {
        question: 'If low = 1 and high = 100, what is the best strategy to guess the secret number in the fewest tries?',
        options: [
          'Guess 1, 2, 3, 4 in order.',
          'Guess random numbers.',
          'Always guess the middle of the remaining range (50, then 25 or 75, etc.).',
          'Guess 100 first.'
        ],
        correctIndex: 2,
        explanation: 'Guessing the middle cuts the possibilities in half every turn (Binary Search) — you can beat 1–100 in at most 7 tries!'
      }
    ]
  }
];
