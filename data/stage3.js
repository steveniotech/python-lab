// Stage 3: Functions & Data Structures (Lessons 13-18)

export const STAGE_3_LESSONS = [
  {
    id: 13,
    stage: 3,
    title: 'Building Code Blocks — Defining Functions',
    shortTitle: 'Defining Functions (def)',
    tagline: 'Package reusable instructions into custom commands using def and parameters!',
    isProject: false,
    learn: {
      analogyTitle: 'A Recipe Card in a Cookbook',
      analogyText:
        'A <strong>function</strong> is like a recipe card labeled "Make Smoothie." Instead of explaining how to wash, slice, and blend fruit every single time, you just write the recipe ONCE with <code>def</code>, and pass in different ingredients (<strong>parameters</strong>) whenever you call it!',
      explanation: [
        'Use the <code>def</code> keyword (short for <em>define</em>) to create your own reusable Python command.',
        '<strong>Parameters</strong> are placeholder variables inside the parentheses <code>def greet(name):</code>. When you call <code>greet("Leo")</code>, Python plugs <code>"Leo"</code> into <code>name</code>!',
        'Defining a function does NOT run it yet—you have to <strong>call</strong> it by writing its name with parentheses: <code>greet("Leo")</code>.'
      ],
      syntaxLabel: 'Defining & Calling Functions',
      syntaxCode: `def celebrate(player, score):
    print(f"🎉 Way to go, {player}!")
    print(f"🏆 You scored {score} points!")

# Call the function twice with different inputs!
celebrate("Zoe", 250)
celebrate("Max", 410)`,
      takeaways: [
        '<code>def function_name(param1, param2):</code> defines a function.',
        'Indent all lines belonging to the function by 4 spaces.',
        'Functions keep your code DRY: <strong>Don\'t Repeat Yourself</strong>!'
      ]
    },
    explore: {
      intro:
        'Run this Robot Dance Command Center! Notice how calling <code>power_up()</code> with different names saves tons of repeated code.',
      starterCode: `# Reusable Game Announcer Functions
def show_banner(game_title):
    print("=" * 30)
    print(f"🎮 {game_title.upper()}")
    print("=" * 30)

def power_up(hero, boost):
    print(f"⚡ {hero} activated +{boost} Turbo Speed!")

show_banner("Cyber Kart 3000")
power_up("Pixel", 50)
power_up("Nova", 85)
`,
      tryIdeas: [
        'Call <code>power_up()</code> a third time with your own hero name and boost number.',
        'Add a new function <code>def shield_on(hero):</code> that prints a shield message.'
      ]
    },
    practice: {
      title: 'Hero Battle Cry Function',
      instructions:
        'Define a function named <code>battle_cry(hero, power)</code> that prints a custom battle cry using an f-string, then call it at least once.',
      requirements: [
        'Define <code>def battle_cry(hero, power):</code> with two parameters',
        'Inside the function, print a line containing both <code>hero</code> and <code>power</code> (e.g., <code>f"{hero} unleashes {power}!"</code>)',
        'Call <code>battle_cry("Aria", "Lightning")</code> so it prints to the Terminal'
      ],
      starterCode: `# Define battle_cry(hero, power) below:


# Now call your function!
`,
      hints: [
        'Start with <code>def battle_cry(hero, power):</code> on line 1.',
        'Inside (indented): <code>print(f"{hero} unleashes {power}!")</code>. Outside (not indented): <code>battle_cry("Aria", "Lightning")</code>.'
      ],
      solution: `def battle_cry(hero, power):
    print(f"{hero} unleashes {power}!")

battle_cry("Aria", "Lightning")`,
      check: {
        requireCodePatterns: [
          { pattern: 'def\\s+battle_cry\\s*\\(', message: 'Define a function named battle_cry(hero, power).' }
        ],
        testCode: `
assert callable(battle_cry), "battle_cry must be a function."
import io, contextlib
buf = io.StringIO()
with contextlib.redirect_stdout(buf):
    battle_cry("TestHero", "Laser")
out = buf.getvalue()
assert "TestHero" in out and "Laser" in out, "battle_cry(hero, power) must print both hero and power!"
`,
        minLines: 1,
        successMessage: '⚡ Function forged! Your reusable battle_cry() works with any hero and power!'
      }
    },
    quiz: [
      {
        question: 'Which keyword creates a new function in Python?',
        options: ['func', 'create', 'def', 'make'],
        correctIndex: 2,
        explanation: 'Python uses def (short for define) to create a function.'
      },
      {
        question: 'What happens if you define `def say_hi(): print("Hi")` but never call `say_hi()`?',
        options: [
          'It prints "Hi" once automatically.',
          'It prints nothing because defining a function only saves the recipe.',
          'It causes a SyntaxError.',
          'It runs forever.'
        ],
        correctIndex: 1,
        explanation: 'A function only runs when you call it with parentheses: say_hi().'
      }
    ]
  },

  {
    id: 14,
    stage: 3,
    title: 'Function Outputs (return) + [Project #2A] Universal Measurement Converter',
    shortTitle: 'return + Project #2A',
    tagline: 'Send results back with return and build a multi-unit Converter Toolkit!',
    isProject: true,
    learn: {
      analogyTitle: 'The Vending Machine',
      analogyText:
        'A function with <code>print()</code> is like a billboard—you can look at it, but you can\'t take it home. A function with <code>return</code> is like a <strong>vending machine</strong>: you put in a coin (parameter) and it hands a snack (the returned value) right back into your hands so you can save it in a variable!',
      explanation: [
        'When a function uses <code>return value</code>, it hands the result back to the line that called it and immediately exits the function.',
        'That means you can save the result: <code>f_temp = c_to_f(25)</code> and use it in further math or f-strings!',
        'In <strong>Project #2A</strong>, we build a <strong>Universal Measurement Converter</strong> with clean converter functions for Temperature (Celsius → Fahrenheit), Length (Kilometers → Miles), and Weight (Kilograms → Pounds)!'
      ],
      syntaxLabel: 'Using return in Converter Functions',
      syntaxCode: `def c_to_f(celsius):
    fahrenheit = (celsius * 9 / 5) + 32
    return fahrenheit

temp_f = c_to_f(20)
print(f"20°C is {temp_f}°F!")  # 20°C is 68.0°F!`,
      proTip:
        '<strong>⚖️ <code>print()</code> vs. <code>return</code> — Know the Difference!</strong><br/>' +
        '• <strong><code>print(x)</code></strong> only shows <code>x</code> on the screen for <em>humans</em> to read. To Python code, a function with no <code>return</code> hands back <code>None</code> (empty!), so <code>total = show_double(5) + 1</code> crashes!<br/>' +
        '• <strong><code>return x</code></strong> hands the actual value back to your <em>code</em> so you can save it in a variable, do more math, or plug it into an f-string: <code>total = make_double(5) + 1</code> → <code>11</code>!',
      takeaways: [
        '<code>return</code> sends a value back to the caller so it can be stored or reused.',
        '<code>print()</code> only shows text on screen; it returns <code>None</code>.',
        'Small, single-purpose functions make big programs easy to test and reuse!'
      ]
    },
    explore: {
      intro:
        'Try out this Universal Measurement Converter menu! It combines three separate <code>return</code> functions into one handy utility app.',
      starterCode: `# [Project #2A] Universal Measurement Converter
def c_to_f(c):
    return round((c * 9 / 5) + 32, 2)

def km_to_miles(km):
    return round(km * 0.621371, 2)

def kg_to_lbs(kg):
    return round(kg * 2.20462, 2)

print("📏 Universal Converter")
print("1. Celsius -> Fahrenheit")
print("2. Kilometers -> Miles")
print("3. Kilograms -> Pounds")

choice = input("Pick 1, 2, or 3: ")
val = float(input("Enter value to convert: "))

if choice == "1":
    print(f"{val}°C = {c_to_f(val)}°F")
elif choice == "2":
    print(f"{val} km = {km_to_miles(val)} miles")
elif choice == "3":
    print(f"{val} kg = {kg_to_lbs(val)} lbs")
else:
    print("Unknown option!")
`,
      tryIdeas: [
        'Run the converter and test <code>100</code> Celsius (boiling point = 212°F) or <code>10</code> km!',
        'Add option 4: <code>def f_to_c(f): return round((f - 32) * 5 / 9, 2)</code>.'
      ]
    },
    practice: {
      title: '[Project #2A] Build 3 Converter Functions',
      beforeNote:
        '<strong>🔍 Quick Reminder — <code>print()</code> vs. <code>return</code>:</strong><br/>' +
        '• <code>def bad(c): print(c * 9 / 5 + 32)</code> → displays on screen, gives <code>None</code> back to your code.<br/>' +
        '• <code>def c_to_f(c): return (c * 9 / 5) + 32</code> → hands the number back so <code>temp = c_to_f(100)</code> stores <code>212.0</code>!<br/>' +
        'Use <code>return</code> inside all three converter functions below.',
      instructions:
        'Create three reusable converter functions that <code>return</code> the converted values (do not just print them—return them so our automated tester can test multiple inputs!).',
      requirements: [
        '<code>c_to_f(c)</code>: returns <code>(c * 9 / 5) + 32</code>',
        '<code>km_to_miles(km)</code>: returns <code>km * 0.62</code> (or <code>0.621371</code>)',
        '<code>kg_to_lbs(kg)</code>: returns <code>kg * 2.2</code> (or <code>2.20462</code>)',
        'Print at least one example conversion using your functions!'
      ],
      starterCode: `# Define your 3 converter functions with return:
def c_to_f(c):
    pass

def km_to_miles(km):
    pass

def kg_to_lbs(kg):
    pass

# Test them with print():
print("0°C in F:", c_to_f(0))
print("10 km in miles:", km_to_miles(10))
print("5 kg in lbs:", kg_to_lbs(5))
`,
      hints: [
        'Replace <code>pass</code> with <code>return (c * 9 / 5) + 32</code> inside <code>c_to_f</code>.',
        'Inside <code>km_to_miles</code> use <code>return km * 0.621371</code>, and inside <code>kg_to_lbs</code> use <code>return kg * 2.20462</code>.'
      ],
      solution: `def c_to_f(c):
    return (c * 9 / 5) + 32

def km_to_miles(km):
    return km * 0.621371

def kg_to_lbs(kg):
    return kg * 2.20462

print("0°C in F:", c_to_f(0))
print("10 km in miles:", round(km_to_miles(10), 2))
print("5 kg in lbs:", round(kg_to_lbs(5), 2))`,
      check: {
        requireCodePatterns: [
          { pattern: '\\breturn\\b', message: 'Use return inside your functions so they hand values back!' }
        ],
        testCode: `
assert abs(c_to_f(0) - 32) < 0.01, f"c_to_f(0) should be 32, got {c_to_f(0)}"
assert abs(c_to_f(100) - 212) < 0.01, f"c_to_f(100) should be 212, got {c_to_f(100)}"
assert abs(km_to_miles(10) - 6.21) < 0.15, f"km_to_miles(10) should be ~6.21, got {km_to_miles(10)}"
assert abs(kg_to_lbs(10) - 22.05) < 0.25, f"kg_to_lbs(10) should be ~22.05, got {kg_to_lbs(10)}"
`,
        successMessage: '🏆 Project #2A Complete! All three converter functions returned accurate results!'
      }
    },
    quiz: [
      {
        question: 'What is the main difference between print() and return inside a function?',
        options: [
          'They do the exact same thing.',
          'return sends a value back so your program can store and reuse it; print() only displays text.',
          'print() exits the function immediately; return does not.',
          'return only works with strings.'
        ],
        correctIndex: 1,
        explanation: 'return hands the computed value back to the caller so you can save it in a variable or do more math with it.'
      },
      {
        question: 'What will x equal after running: def double(n): return n * 2; x = double(7) + 1',
        options: ['7', '14', '15', 'None'],
        correctIndex: 2,
        explanation: 'double(7) returns 14, and 14 + 1 equals 15!'
      }
    ]
  },

  {
    id: 15,
    stage: 3,
    title: 'Data Trains — Lists',
    shortTitle: 'Lists & Operations',
    tagline: 'Store collections of items in order, add/remove cars, check with `in`, and loop through them!',
    isProject: false,
    learn: {
      analogyTitle: 'A Cargo Train with Numbered Cars',
      analogyText:
        'A <strong>list</strong> is like a train made of square brackets <code>[ ]</code>. Each train car holds an item and has a number starting at <code>0</code>. You can hook a new car onto the back with <code>.append()</code>, unhook a car with <code>.remove()</code>, or walk down every car with a <code>for</code> loop!',
      explanation: [
        'Instead of making 20 variables (<code>item1</code>, <code>item2</code>, ...), store them all in ONE list: <code>backpack = ["sword", "torch", "apple"]</code>.',
        'Essential List Superpowers:',
        '• <code>backpack[0]</code> → first item (<code>"sword"</code>)<br/>• <code>backpack.append("shield")</code> → adds to the end<br/>• <code>backpack.remove("apple")</code> → removes by value<br/>• <code>"torch" in backpack</code> → checks membership (<code>True</code>/<code>False</code>)<br/>• <code>for item in backpack:</code> → loops through every item cleanly!'
      ],
      syntaxLabel: 'Essential List Operations',
      syntaxCode: `party = ["Mario", "Luigi", "Peach"]
party.append("Yoshi")      # Add to end
party.remove("Luigi")      # Remove item

if "Yoshi" in party:
    print("🦖 Yoshi joined the team!")

for member in party:
    print(f"- {member}")`,
      takeaways: [
        'Lists use square brackets <code>[ ]</code> and start indexing at <code>0</code>.',
        '<code>.append(x)</code> adds to the end; <code>.remove(x)</code> removes the first matching item.',
        'Use <code>item in my_list</code> to check if something exists inside a list.'
      ]
    },
    explore: {
      intro:
        'Run this RPG Backpack Manager to see <code>.append()</code>, <code>.remove()</code>, <code>len()</code>, <code>in</code>, and looping over a list!',
      starterCode: `# RPG Inventory Backpack
backpack = ["Wooden Sword", "Map", "Health Potion"]
print("Starting gear:", backpack)

# Found a new item!
backpack.append("Dragon Shield")
# Drank the potion!
backpack.remove("Health Potion")

print(f"Total items now: {len(backpack)}")
if "Dragon Shield" in backpack:
    print("🛡️ You are ready for the boss fight!")

print("\\nInventory Check:")
for idx, item in enumerate(backpack, start=1):
    print(f"  {idx}. {item}")
`,
      tryIdeas: [
        'Append <code>"Magic Wand"</code> to the backpack.',
        'Print the very last item using <code>backpack[-1]</code>.'
      ]
    },
    practice: {
      title: 'Quest Party Roster Manager',
      instructions:
        'Manage a list named <code>heroes</code> using <code>.append()</code>, <code>.remove()</code>, <code>in</code>, and a <code>for</code> loop!',
      requirements: [
        'Start with <code>heroes = ["Nova", "Rex", "Kai"]</code>',
        'Append <code>"Luna"</code> to <code>heroes</code>',
        'Remove <code>"Rex"</code> from <code>heroes</code>',
        'Create <code>has_luna = "Luna" in heroes</code>',
        'Loop through <code>heroes</code> with a <code>for</code> loop and print each hero'
      ],
      starterCode: `heroes = ["Nova", "Rex", "Kai"]

# 1. Append "Luna" and remove "Rex"


# 2. Check if "Luna" is in heroes
has_luna = False

# 3. Loop through heroes and print each one:
`,
      hints: [
        'Use <code>heroes.append("Luna")</code> and <code>heroes.remove("Rex")</code>.',
        'Use <code>has_luna = "Luna" in heroes</code> and <code>for h in heroes: print(h)</code>.'
      ],
      solution: `heroes = ["Nova", "Rex", "Kai"]
heroes.append("Luna")
heroes.remove("Rex")
has_luna = "Luna" in heroes

for h in heroes:
    print(h)`,
      check: {
        requireCodePatterns: [
          { pattern: '\\.append\\s*\\(', message: 'Use .append() to add "Luna".' },
          { pattern: '\\.remove\\s*\\(', message: 'Use .remove() to remove "Rex".' },
          { pattern: '\\bfor\\b', message: 'Use a for loop to print each hero.' }
        ],
        testCode: `
assert heroes == ["Nova", "Kai", "Luna"], f"Expected ['Nova', 'Kai', 'Luna'], got {heroes}"
assert has_luna is True, "has_luna should be True."
`,
        stdoutContains: ['Nova', 'Kai', 'Luna'],
        successMessage: '🚂 All aboard! You mastered creating, editing, checking, and looping through lists!'
      }
    },
    quiz: [
      {
        question: 'If fruits = ["apple", "banana", "mango"], what does fruits.append("kiwi") do?',
        options: [
          'Replaces "apple" with "kiwi".',
          'Adds "kiwi" to the end of the list.',
          'Removes "kiwi" from the list.',
          'Sorts the list alphabetically.'
        ],
        correctIndex: 1,
        explanation: '.append() always hooks the new item onto the end of the list.'
      },
      {
        question: 'What does "cat" in ["dog", "cat", "bird"] evaluate to?',
        options: ['1', '"cat"', 'True', 'False'],
        correctIndex: 2,
        explanation: 'The `in` operator returns True if the item is found inside the list, otherwise False.'
      }
    ]
  },

  {
    id: 16,
    stage: 3,
    title: '[Project #2B] Word Guessing Game (Hangman)',
    shortTitle: 'Project #2B: Hangman',
    tagline: 'Combine lists, strings, functions, and loops to build a playable Hangman word game!',
    isProject: true,
    learn: {
      analogyTitle: 'Uncovering Mystery Tiles on a Game Show',
      analogyText:
        'Think of Hangman like a TV game show board! At the start, every letter of the secret word is hidden behind an underscore tile: <code>_ _ _ _ _ _</code>. Every time a player guesses a letter, we check each spot—if it matches, we flip that tile over!',
      explanation: [
        'In <strong>Project #2B</strong>, we store the secret word (e.g., <code>"python"</code>) and a list of <code>guessed_letters = []</code>.',
        '<strong>String-Building Accumulator Pattern:</strong> Just like adding numbers into <code>total = 0</code> in Stage 2, you can build a display string piece by piece! Start with an empty string <code>display = ""</code>, loop through every letter <code>ch</code> in <code>secret</code>, and glue on <code>ch + " "</code> if it was guessed, or <code>"_ "</code> if it is still hidden (then call <code>.strip()</code> to trim the trailing space).',
        'You can also collect each letter or <code>"_"</code> into a list and join them with <code>" ".join(shown)</code>—both give the exact same board! If the player guesses a letter NOT in <code>secret</code>, subtract 1 from <code>lives</code>. If no <code>"_"</code> remain, they win!'
      ],
      syntaxLabel: 'String-Building Accumulator Pattern for Hangman',
      syntaxCode: `def display_word(secret, guessed):
    display = ""                 # Start with an empty string
    for ch in secret:            # Check every letter one by one
        if ch in guessed:
            display += ch + " "  # Reveal matched letter
        else:
            display += "_ "      # Hide unguessed letter
    return display.strip()       # Remove the extra space at the end

print(display_word("python", ["p", "o"]))  # p _ _ _ o _`,
      proTip:
        '<strong>🧩 Alternative List + Join Pattern:</strong> Prefer lists? Build <code>shown = []</code>, append <code>ch</code> or <code>"_"</code> inside the loop, and return <code>" ".join(shown)</code>. Both patterns work great!',
      takeaways: [
        'The <strong>string accumulator</strong> (<code>display = ""</code> + <code>display += ...</code>) builds custom text step-by-step inside a <code>for</code> loop.',
        '<code>display.strip()</code> or <code>" ".join(my_list)</code> keeps spaces neat between letters without trailing blanks.',
        'Check <code>if guess in guessed:</code> to prevent losing lives for duplicate guesses!'
      ]
    },
    explore: {
      intro:
        'Play a full round of Terminal Hangman! Watch how <code>get_board()</code> uses the string-building accumulator loop to uncover letters as you guess <code>a</code>, <code>e</code>, <code>o</code>, <code>p</code>, <code>t</code>, <code>n</code>.',
      starterCode: `import random

words = ["python", "robot", "galaxy", "coding", "wizard"]
secret = random.choice(words)
guessed = []
lives = 6

# String-building accumulator: builds e.g. "p _ _ _ o _"
def get_board(word, guesses):
    display = ""
    for ch in word:
        if ch in guesses:
            display += ch + " "
        else:
            display += "_ "
    return display.strip()

print("🪢 === WELCOME TO PYTHON HANGMAN ===")

while lives > 0:
    board = get_board(secret, guessed)
    print(f"\\nWord: {board}   |   ❤️ Lives: {lives}")

    if "_" not in board:
        print(f"🎉 YOU SAVED THE DAY! The word was '{secret}'!")
        break

    letter = input("Guess a letter: ").strip().lower()
    if len(letter) != 1:
        print("⚠️ Please type just ONE letter!")
        continue
    if letter in guessed:
        print("🔁 You already guessed that letter!")
        continue

    guessed.append(letter)
    if letter in secret:
        print(f"✅ Nice! '{letter}' is in the word!")
    else:
        lives -= 1
        print(f"❌ Nope! '{letter}' is not there.")

if lives == 0:
    print(f"💀 Game Over! The secret word was '{secret}'.")
`,
      tryIdeas: [
        'Play a full round in the Terminal!',
        'Add 5 more words of your favorite theme (like Minecraft, Pokémon, or Space) to <code>words</code>.'
      ]
    },
    practice: {
      title: 'Build the Hangman Board Reveal Function',
      instructions:
        'Build the core engine of Hangman: write a function <code>reveal_word(secret, guessed)</code> that takes a secret word and a list of guessed letters, and returns the revealed board string (with <code>"_"</code> for hidden letters, separated by spaces).',
      requirements: [
        'Define <code>def reveal_word(secret, guessed):</code>',
        'For each letter in <code>secret</code>, include the letter if it is in <code>guessed</code>, else <code>"_"</code>',
        'Return the letters joined by a single space using <code>" ".join(...)</code> (e.g., <code>reveal_word("cat", ["c", "t"])</code> returns <code>"c _ t"</code>)',
        'Also write a function <code>is_won(secret, guessed)</code> that returns <code>True</code> if every letter of <code>secret</code> is in <code>guessed</code>, else <code>False</code>'
      ],
      starterCode: `# Core Hangman Functions
def reveal_word(secret, guessed):
    # Return e.g. "c _ t" when secret="cat" and guessed=["c", "t"]
    pass

def is_won(secret, guessed):
    # Return True if all letters in secret are in guessed, else False
    pass

print(reveal_word("python", ["p", "o"]))
print("Won yet?", is_won("cat", ["c", "a", "t"]))
`,
      hints: [
        'String accumulator way: start <code>display = ""</code>, loop <code>for ch in secret:</code>, add <code>ch + " "</code> if <code>ch in guessed</code> else <code>"_ "</code>, and <code>return display.strip()</code>. (Or append to a list and return <code>" ".join(result)</code>!)',
        'In <code>is_won</code>: loop <code>for ch in secret:</code> and if <code>ch not in guessed: return False</code>; after the loop <code>return True</code>!'
      ],
      solution: `def reveal_word(secret, guessed):
    result = []
    for ch in secret:
        if ch in guessed:
            result.append(ch)
        else:
            result.append("_")
    return " ".join(result)

def is_won(secret, guessed):
    for ch in secret:
        if ch not in guessed:
            return False
    return True

print(reveal_word("python", ["p", "o"]))
print("Won yet?", is_won("cat", ["c", "a", "t"]))`,
      check: {
        testCode: `
assert reveal_word("cat", ["c", "t"]) == "c _ t", f"Expected 'c _ t', got {reveal_word('cat', ['c', 't'])!r}"
assert reveal_word("python", ["p", "o"]) == "p _ _ _ o _", f"Expected 'p _ _ _ o _', got {reveal_word('python', ['p', 'o'])!r}"
assert is_won("cat", ["c", "a", "t"]) is True, "is_won('cat', ['c','a','t']) should be True."
assert is_won("cat", ["c", "a"]) is False, "is_won('cat', ['c','a']) should be False."
`,
        successMessage: '🏆 Project #2B Complete! Your Hangman reveal and victory logic are rock-solid!'
      }
    },
    quiz: [
      {
        question: 'What does " ".join(["p", "_", "t"]) produce?',
        options: ['"p_t"', '"p _ t"', '["p", " ", "_", " ", "t"]', 'Error'],
        correctIndex: 1,
        explanation: '" ".join(list) combines all strings in the list with a single space between each element.'
      },
      {
        question: 'Why do we store guessed letters in a list like guessed = []?',
        options: [
          'So we remember every letter already tried and can reveal all matching spots at once.',
          'Because Python cannot store letters in variables.',
          'To make the game crash faster.',
          'Lists automatically pick random words.'
        ],
        correctIndex: 0,
        explanation: 'Keeping a list of guessed letters lets us display every revealed spot and warn players about repeats!'
      }
    ]
  },

  {
    id: 17,
    stage: 3,
    title: 'Smart Label Cabinets — Dictionaries',
    shortTitle: 'Dictionaries (key: value)',
    tagline: 'Store linked pairs of data with curly braces {key: value}, update values, and loop with .items()!',
    isProject: false,
    learn: {
      analogyTitle: 'A Real-World Dictionary or Locker Cabinet',
      analogyText:
        'A list finds things by slot number (0, 1, 2). A <strong>dictionary</strong> finds things by a meaningful <strong>key</strong> label—just like looking up a word in a real dictionary to get its definition, or opening the locker labeled <code>"gold"</code> to find <code>150</code>!',
      explanation: [
        'Dictionaries use curly braces <code>{ }</code> with <code>key: value</code> pairs separated by commas.',
        'Look up a value with <code>stats["hp"]</code>, update or add a new key with <code>stats["coins"] = 50</code>, and check if a key exists using <code>"hp" in stats</code>.',
        'To loop over BOTH keys and values at the same time, use <code>for key, value in my_dict.items():</code>!'
      ],
      syntaxLabel: 'Dictionary Create, Update & .items() Loop',
      syntaxCode: `hero = {
    "name": "Echo",
    "hp": 100,
    "gold": 45
}

hero["gold"] += 20          # Update existing key
hero["weapon"] = "Laser"    # Add brand new key!

for stat, val in hero.items():
    print(f"{stat}: {val}")`,
      takeaways: [
        'Dictionaries map unique <strong>keys</strong> to <strong>values</strong>: <code>{"apple": 1.50}</code>.',
        'Assigning <code>d[key] = value</code> updates the key if it exists or adds it if it is new.',
        'Use <code>.items()</code> to iterate over key-value pairs cleanly.'
      ]
    },
    explore: {
      intro:
        'Run this Game Character Stat Sheet! Notice how clean it is to look up <code>player["level"]</code> instead of remembering index numbers.',
      starterCode: `# Character Stats Dictionary
player = {
    "name": "Byte",
    "class": "Techno-Mage",
    "level": 4,
    "mana": 80
}

# Level up!
player["level"] += 1
player["mana"] = 100
player["pet"] = "Cyber Fox"

print("📜 === CHARACTER SHEET ===")
for key, value in player.items():
    print(f"  {key.upper()}: {value}")
`,
      tryIdeas: [
        'Add a new key <code>player["guild"] = "io Tech Center"</code>.',
        'Check if <code>"pet" in player</code> and print a special message!'
      ]
    },
    practice: {
      title: 'Snack Menu Dictionary',
      instructions:
        'Create and update a dictionary named <code>prices</code> mapping snack names to their dollar prices, then print every item using <code>.items()</code>.',
      requirements: [
        'Create <code>prices = {"pizza": 3.5, "juice": 2.0, "cookie": 1.5}</code>',
        'Add a new item <code>"popcorn": 2.5</code> to <code>prices</code>',
        'Update <code>"pizza"</code> price to <code>4.0</code>',
        'Use a <code>for item, cost in prices.items():</code> loop to print each snack and its price'
      ],
      starterCode: `# Create, update, and loop through the snack menu dictionary!
prices = {
    "pizza": 3.5,
    "juice": 2.0,
    "cookie": 1.5
}

# 1. Add "popcorn" for 2.5 and update "pizza" to 4.0


# 2. Loop using .items() and print each snack:
`,
      hints: [
        'Add/update keys with square brackets: <code>prices["popcorn"] = 2.5</code> and <code>prices["pizza"] = 4.0</code>.',
        'Loop with: <code>for item, cost in prices.items(): print(f"{item}: \${cost}")</code>.'
      ],
      solution: `prices = {
    "pizza": 3.5,
    "juice": 2.0,
    "cookie": 1.5
}

prices["popcorn"] = 2.5
prices["pizza"] = 4.0

for item, cost in prices.items():
    print(f"{item}: \${cost}")`,
      check: {
        requireCodePatterns: [
          { pattern: '\\.items\\s*\\(', message: 'Use .items() to loop through keys and values!' }
        ],
        testCode: `
assert prices.get("popcorn") == 2.5, "Add 'popcorn': 2.5 to prices."
assert prices.get("pizza") == 4.0, "Update 'pizza' price to 4.0."
assert len(prices) == 4, "prices should have 4 items."
`,
        stdoutContains: ['popcorn', '4.0'],
        successMessage: '🗂️ Dictionary pro! Your labeled data cabinet works like magic!'
      }
    },
    quiz: [
      {
        question: 'Given scores = {"Mia": 95, "Sam": 88}, how do you get Mia\'s score?',
        options: ['scores(0)', 'scores["Mia"]', 'scores.0', 'scores["95"]'],
        correctIndex: 1,
        explanation: 'You look up dictionary values using their key inside square brackets: scores["Mia"].'
      },
      {
        question: 'Which method lets you loop through BOTH keys and values of a dictionary?',
        options: ['.both()', '.pairs()', '.items()', '.all()'],
        correctIndex: 2,
        explanation: 'for key, value in my_dict.items(): gives you both key and value each turn!'
      }
    ]
  },

  {
    id: 18,
    stage: 3,
    title: '[Project #3] Store Inventory & Value Manager',
    shortTitle: 'Project #3: Store Manager',
    tagline: 'Use nested dictionaries to track item prices & stock, sell items, and compute total store value!',
    isProject: true,
    learn: {
      analogyTitle: 'A Digital Cash Register & Warehouse',
      analogyText:
        'Real shops like Lego or GameStop need to know TWO things about every product: its <strong>price</strong> and how many are in <strong>stock</strong>. By putting a mini-dictionary inside a big dictionary, each product holds both facts neatly!',
      explanation: [
        'In <strong>Project #3</strong>, our store inventory uses a <strong>nested dictionary</strong> (a dictionary inside a dictionary!) so each product stores both its <code>"price"</code> and <code>"stock"</code>:',
        '<code>inventory = {"apple": {"price": 1.5, "stock": 10}}</code>',
        'To compute the <strong>total store value</strong>, loop over <code>inventory.items()</code> and add <code>info["price"] * info["stock"]</code> into an accumulator!'
      ],
      syntaxLabel: '2-Step Double-Bracket Breakdown & Total Value',
      syntaxCode: `inventory = {
    "notebook": {"price": 3.0, "stock": 10},
    "marker": {"price": 1.5, "stock": 20}
}

# 2-Step Double-Bracket Lookup:
# Step 1 (Outer drawer): grab the item's mini-dictionary
nb_info = inventory["notebook"]      # {"price": 3.0, "stock": 10}
# Step 2 (Inner label): grab the price inside it
nb_price = nb_info["price"]          # 3.0

# Shortcut combining Step 1 + Step 2 in one line:
print(inventory["notebook"]["price"])  # 3.0

# Total value = (3.0 * 10) + (1.5 * 20) = 60.0
total_value = 0
for name, info in inventory.items():
    total_value += info["price"] * info["stock"]
print(f"Total Store Value: \${total_value:.2f}")`,
      proTip:
        '<strong>🗄️ Reading Double Brackets Left-to-Right:</strong> Whenever you see <code>inventory["apple"]["price"]</code>, read it in 2 calm steps:<br/>' +
        '<strong>Step 1:</strong> <code>inventory["apple"]</code> opens the <code>"apple"</code> folder → <code>{"price": 1.5, "stock": 10}</code>.<br/>' +
        '<strong>Step 2:</strong> <code>["price"]</code> pulls the <code>"price"</code> tag right out of that folder → <code>1.5</code>!',
      takeaways: [
        'Read double brackets left-to-right: <code>inventory[item_name]["price"]</code> opens the item first, then its price.',
        'Nested dictionaries let each item store multiple attributes (like price AND stock).',
        'Before selling an item, check that it exists AND has enough stock (<code>inventory[item]["stock"] >= qty</code>).',
        '<code>:.2f</code> inside an f-string formats money cleanly to 2 decimal places (like <code>$12.50</code>)!'
      ]
    },
    explore: {
      intro:
        'Run this interactive io Tech Center Campus Shop! Try viewing inventory, selling items, or adding a brand-new gadget to stock.',
      starterCode: `# [Project #3] io Tech Center Store Inventory & Value Manager
inventory = {
    "mouse": {"price": 25.0, "stock": 4},
    "keyboard": {"price": 45.0, "stock": 3},
    "usb": {"price": 10.0, "stock": 12}
}

# Quick 2-step lookup preview:
# inventory["mouse"] -> {"price": 25.0, "stock": 4}
# inventory["mouse"]["price"] -> 25.0
print("Sample lookup — mouse price:", inventory["mouse"]["price"])

def store_value(inv):
    total = 0.0
    for info in inv.values():
        total += info["price"] * info["stock"]
    return total

def show_store(inv):
    print("\\n🏪 === STORE INVENTORY ===")
    for item, info in inv.items():
        print(f"  - {item}: \${info['price']:.2f} ({info['stock']} in stock)")
    print(f"💰 Total Store Value: \${store_value(inv):.2f}")

show_store(inventory)
buy = input("\\nWhich item do you want to buy? ").strip().lower()
if buy in inventory and inventory[buy]["stock"] > 0:
    inventory[buy]["stock"] -= 1
    print(f"✅ Sold 1 {buy} for \${inventory[buy]['price']:.2f}!")
else:
    print("❌ Sorry, item unavailable or out of stock.")

show_store(inventory)
`,
      tryIdeas: [
        'Run it and buy a <code>mouse</code>—watch the stock drop from 4 to 3 and the Total Store Value drop by $25!',
        'Add a new item like <code>"headphones": {"price": 60.0, "stock": 5}</code>.'
      ]
    },
    practice: {
      title: 'Build Store Manager Functions',
      instructions:
        'Complete two functions for our Store Manager: <code>sell_item(inv, item, qty)</code> and <code>calculate_total_value(inv)</code>.',
      requirements: [
        '<code>calculate_total_value(inv)</code>: loops through <code>inv</code> and returns the sum of <code>price * stock</code> for all items',
        '<code>sell_item(inv, item, qty)</code>: if <code>item in inv</code> and <code>inv[item]["stock"] >= qty</code>, subtracts <code>qty</code> from stock and returns <code>True</code>; otherwise returns <code>False</code>',
        'Print the total value before and after selling 2 apples'
      ],
      starterCode: `store = {
    "apple": {"price": 2.0, "stock": 10},
    "banana": {"price": 1.0, "stock": 5}
}

def calculate_total_value(inv):
    # Return total price * stock across all items
    pass

def sell_item(inv, item, qty):
    # If item exists and has enough stock, reduce stock and return True; else False
    pass

print("Before:", calculate_total_value(store))
sell_item(store, "apple", 2)
print("After:", calculate_total_value(store))
`,
      hints: [
        'In <code>calculate_total_value</code>: start <code>total = 0</code>, loop <code>for info in inv.values(): total += info["price"] * info["stock"]</code>, then <code>return total</code>.',
        'In <code>sell_item</code>: <code>if item in inv and inv[item]["stock"] >= qty: inv[item]["stock"] -= qty; return True</code> else <code>return False</code>.'
      ],
      solution: `store = {
    "apple": {"price": 2.0, "stock": 10},
    "banana": {"price": 1.0, "stock": 5}
}

def calculate_total_value(inv):
    total = 0
    for info in inv.values():
        total += info["price"] * info["stock"]
    return total

def sell_item(inv, item, qty):
    if item in inv and inv[item]["stock"] >= qty:
        inv[item]["stock"] -= qty
        return True
    return False

print("Before:", calculate_total_value(store))
sell_item(store, "apple", 2)
print("After:", calculate_total_value(store))`,
      check: {
        testCode: `
test_inv = {"pen": {"price": 2.0, "stock": 5}, "pad": {"price": 4.0, "stock": 3}}
assert calculate_total_value(test_inv) == 22.0, f"Expected 22.0, got {calculate_total_value(test_inv)}"
assert sell_item(test_inv, "pen", 2) is True, "sell_item should return True when enough stock exists."
assert test_inv["pen"]["stock"] == 3, "Stock of pen should decrease from 5 to 3."
assert sell_item(test_inv, "pen", 10) is False, "sell_item should return False when not enough stock."
assert sell_item(test_inv, "gold", 1) is False, "sell_item should return False for missing items."
`,
        successMessage: '🏆 Stage 3 Complete! Your Store Inventory & Value Manager passed every business check!'
      }
    },
    quiz: [
      {
        question: 'Given inv = {"hat": {"price": 12, "stock": 4}}, how do you access the stock of "hat"?',
        options: ['inv["stock"]', 'inv["hat"]["stock"]', 'inv["hat", "stock"]', 'inv.hat.stock'],
        correctIndex: 1,
        explanation: 'First access the outer key ["hat"], then the inner key ["stock"]!'
      },
      {
        question: 'Why should sell_item() check `inv[item]["stock"] >= qty` before subtracting?',
        options: [
          'So the shop cannot accidentally sell more items than it actually has (negative stock)!',
          'Because Python cannot subtract numbers.',
          'To increase the price automatically.',
          'It is not needed.'
        ],
        correctIndex: 0,
        explanation: 'Validating stock prevents impossible negative inventory bugs!'
      }
    ]
  }
];
