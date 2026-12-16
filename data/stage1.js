// Stage 1: Programming Foundations & Decision Logic (Lessons 1-6)

export const STAGE_1_LESSONS = [
  {
    id: 1,
    stage: 1,
    title: 'Welcome to Python & print()',
    shortTitle: 'Welcome & print()',
    tagline: 'Send your very first commands to the computer and print messages to the screen!',
    isProject: false,
    learn: {
      analogyTitle: 'The Computer Megaphone',
      analogyText:
        'Imagine Python is a super-fast robot assistant standing on a stage. Whenever you use <code>print()</code>, you hand the robot a megaphone and tell it exactly what to shout out to the Terminal screen!',
      explanation: [
        '<strong>Python</strong> is one of the most popular programming languages in the world—used to build games, apps, robots, and AI. Even better, Python reads almost like plain English!',
        'To display text on the screen, we use the built-in <code>print()</code> function. Text must be wrapped inside quotation marks (either <code>"double quotes"</code> or <code>\'single quotes\'</code>).',
        'You can also leave notes for humans using a <code>#</code> symbol. Anything after <code>#</code> on a line is a <strong>comment</strong>—Python completely ignores it!'
      ],
      syntaxLabel: 'Using print() and Comments',
      syntaxCode: `# This is a comment (Python ignores it!)
print("Hello, io Tech Center!")
print("I am learning Python!")
print(2026)  # Numbers don't need quotes`,
      takeaways: [
        '<code>print("text")</code> shows messages in the Terminal.',
        'Text (called a <strong>string</strong>) must be wrapped in matching quotes.',
        'Python runs your code line by line, from top to bottom.',
        'Comments start with <code>#</code> and help explain your code.'
      ]
    },
    explore: {
      intro:
        'Look at the starter code on the right. It uses three <code>print()</code> commands to introduce our coding academy and draw a tiny rocket!',
      starterCode: `# Welcome to your first Python program!
print("🚀 Welcome to io Tech Center!")
print("Ready to launch into Python coding!")
print("3... 2... 1... Blast off!")
`,
      tryIdeas: [
        'Change the first message to say your own name!',
        'Add a fourth <code>print()</code> line with your favorite emoji or hobby.',
        'Try printing a number like <code>print(100)</code> without quotes.'
      ]
    },
    practice: {
      title: 'Coder Introduction Card',
      instructions:
        'Write a Python program that prints a 3-line Coder Card introducing yourself to the io Tech Center class.',
      requirements: [
        'Line 1: Print <code>=== CODER CARD ===</code>',
        'Line 2: Print a line that includes the word <code>Python</code>',
        'Line 3: Print your favorite game, sport, or food (any message!)'
      ],
      starterCode: `# Mission: Print your 3-line Coder Card!
print("=== CODER CARD ===")
# Add 2 more print() statements below:
`,
      hints: [
        'Each <code>print()</code> statement goes on its own line and needs parentheses <code>()</code> and quotes <code>""</code>.',
        'Example line 2: <code>print("Future Python Master!")</code>'
      ],
      solution: `print("=== CODER CARD ===")
print("Future Python Master!")
print("Favorite snack: Pizza")`,
      check: {
        requireCodePatterns: [
          { pattern: 'print\\s*\\(', message: 'Use print() statements to show your Coder Card.' }
        ],
        stdoutContains: ['=== CODER CARD ===', 'Python'],
        minLines: 3,
        successMessage: 'Awesome Coder Card! You just wrote and verified your first Python program!'
      }
    },
    quiz: [
      {
        question: 'Which line of Python code will correctly print Hello World without an error?',
        options: [
          'print(Hello World)',
          'print("Hello World")',
          'PRINT("Hello World")',
          'say("Hello World")'
        ],
        correctIndex: 1,
        explanation: 'Python is case-sensitive (lowercase print) and text must be inside quotation marks.'
      },
      {
        question: 'What does Python do when it sees a line starting with # ?',
        options: [
          'It prints the line in bold letters.',
          'It stops the program with an error.',
          'It ignores it because it is a comment for humans.',
          'It repeats the line twice.'
        ],
        correctIndex: 2,
        explanation: 'Comments starting with # are notes for programmers and are skipped by Python.'
      }
    ]
  },

  {
    id: 2,
    stage: 1,
    title: 'Data Boxes — Variables & 4 Core Types',
    shortTitle: 'Variables & Types',
    tagline: 'Store text, numbers, decimals, and True/False values inside labeled memory boxes.',
    isProject: false,
    learn: {
      analogyTitle: 'Labeled Storage Boxes',
      analogyText:
        'Think of a <strong>variable</strong> as a cardboard box with a sticky-note label on the front (like <code>score</code> or <code>hero_name</code>). You can put data inside the box, peek inside it anytime, or swap out what is inside!',
      explanation: [
        'To create a variable, write the label name, an equals sign <code>=</code>, and the value you want to store.',
        'Python has <strong>4 core data types</strong> you will use every single day:',
        '1. <code>str</code> (String): Text inside quotes like <code>"Nova"</code>.<br/>2. <code>int</code> (Integer): Whole numbers like <code>12</code> or <code>-5</code>.<br/>3. <code>float</code> (Float): Decimal numbers like <code>9.5</code> or <code>3.14</code>.<br/>4. <code>bool</code> (Boolean): Only <code>True</code> or <code>False</code> (capital T/F!).'
      ],
      syntaxLabel: 'The 4 Core Data Types',
      syntaxCode: `hero_name = "Nova"    # str (text)
level = 5             # int (whole number)
speed = 7.5           # float (decimal)
has_shield = True     # bool (True or False)

print(hero_name, "is on level", level)
print(type(speed))    # Shows <class 'float'>`,
      takeaways: [
        'Variable names cannot contain spaces—use <code>snake_case</code> like <code>player_score</code>.',
        'Use <code>type(variable)</code> to check what type of data is inside a box.',
        '<code>True</code> and <code>False</code> have NO quotes and start with a capital letter.'
      ]
    },
    explore: {
      intro:
        'Run this character profile script to see all 4 data types in action and inspect their types with <code>type()</code>.',
      starterCode: `# Character Stats using all 4 core types
character = "Pixel Knight"
hp = 100
crit_chance = 0.25
is_powered_up = True

print("Hero:", character)
print("HP:", hp)
print("Crit Chance:", crit_chance)
print("Powered Up?", is_powered_up)

# Check the data types!
print("Type of hp:", type(hp))
print("Type of is_powered_up:", type(is_powered_up))
`,
      tryIdeas: [
        'Update <code>hp</code> to <code>150</code> and re-run.',
        'Change <code>is_powered_up</code> to <code>False</code>.',
        'Print <code>type(character)</code> and <code>type(crit_chance)</code>.'
      ]
    },
    practice: {
      title: 'Create a Video Game Pet Profile',
      instructions:
        'Create 4 variables using all 4 Python data types to describe a virtual pet, then print them.',
      requirements: [
        'Create <code>pet_name</code> as a <code>str</code> (e.g., <code>"Sparky"</code>)',
        'Create <code>pet_age</code> as an <code>int</code> (whole number)',
        'Create <code>pet_weight</code> as a <code>float</code> (decimal number like <code>4.2</code>)',
        'Create <code>is_happy</code> as a <code>bool</code> (<code>True</code> or <code>False</code>)',
        'Print <code>pet_name</code> so it appears in the Terminal'
      ],
      starterCode: `# Create your 4 pet variables below:
pet_name = ""
pet_age = 0
pet_weight = 0.0
is_happy = True

# Print your pet's name below:
`,
      hints: [
        'Make sure <code>pet_name</code> is not empty (put a real name inside quotes like <code>"Mochi"</code>).',
        'A <code>float</code> must have a decimal point, like <code>5.5</code>, and <code>pet_age</code> should be a whole number like <code>3</code>.'
      ],
      solution: `pet_name = "Mochi"
pet_age = 3
pet_weight = 4.5
is_happy = True

print(pet_name, pet_age, pet_weight, is_happy)`,
      check: {
        testCode: `
assert isinstance(pet_name, str) and len(pet_name.strip()) > 0, "pet_name must be a non-empty string (str)."
assert type(pet_age) is int and pet_age > 0, "pet_age must be a positive whole number (int)."
assert isinstance(pet_weight, float) and pet_weight > 0, "pet_weight must be a positive decimal (float)."
assert isinstance(is_happy, bool), "is_happy must be True or False (bool)."
`,
        minLines: 1,
        successMessage: 'Spot on! All 4 Python data types are stored properly in your variables!'
      }
    },
    quiz: [
      {
        question: 'What is the data type of the value 12.0 in Python?',
        options: ['int', 'str', 'float', 'bool'],
        correctIndex: 2,
        explanation: 'Any number with a decimal point—even .0—is stored as a float.'
      },
      {
        question: 'Which of these is a valid Python variable name?',
        options: ['2nd_player', 'player score', 'player_score', 'player-score'],
        correctIndex: 2,
        explanation: 'Variable names cannot start with a number or contain spaces or hyphens. Use underscores!'
      }
    ]
  },

  {
    id: 3,
    stage: 1,
    title: 'Python Math Lab',
    shortTitle: 'Python Math Lab',
    tagline: 'Turn Python into a super-calculator and unlock the secret power of the % modulus operator!',
    isProject: false,
    learn: {
      analogyTitle: 'Sharing Pizza Slices Evenly',
      analogyText:
        'Suppose 3 friends share 10 pizza slices equally. Everyone gets <code>3</code> slices (<code>10 // 3</code>), and there is <strong><code>1</code> leftover slice</strong>! In Python, the modulus operator <code>%</code> tells you that leftover remainder: <code>10 % 3 == 1</code>.',
      explanation: [
        'Python can crunch huge numbers in milliseconds using standard math operators: <code>+</code> (add), <code>-</code> (subtract), <code>*</code> (multiply), <code>/</code> (divide), and <code>**</code> (exponents/powers).',
        'Two special operators are favorites for game developers: <strong>integer division</strong> <code>//</code> (drops the decimal) and <strong>modulus</strong> <code>%</code> (gives the remainder).',
        '<strong>Super Trick:</strong> To check if any number is <strong>even</strong>, check if <code>number % 2 == 0</code>! If the remainder when dividing by 2 is 0, it is even; if it is 1, it is odd.'
      ],
      syntaxLabel: 'Python Math Operators',
      syntaxCode: `coins = 25
print("Add:", coins + 10)       # 35
print("Multiply:", coins * 2)   # 50
print("Divide:", 10 / 4)        # 2.5
print("Floor Div:", 10 // 4)    # 2
print("Remainder:", 10 % 4)     # 2
print("Is 14 even?", 14 % 2 == 0)  # True`,
      takeaways: [
        'Regular division <code>/</code> always returns a <code>float</code> (e.g., <code>8 / 2</code> is <code>4.0</code>).',
        'Modulus <code>%</code> gives the remainder after division.',
        '<code>num % 2 == 0</code> is the universal coder trick for checking even numbers!'
      ]
    },
    explore: {
      intro:
        'Suppose you won 53 arcade tickets and each prize costs 8 tickets. Run this code to see how many prizes you can buy and how many tickets are left over!',
      starterCode: `# Arcade Ticket Calculator
tickets = 53
prize_cost = 8

prizes_bought = tickets // prize_cost
leftover_tickets = tickets % prize_cost

print("Prizes you can buy:", prizes_bought)
print("Leftover tickets:", leftover_tickets)

# Even or Odd check
mystery_number = 42
print("Is", mystery_number, "even?", mystery_number % 2 == 0)
`,
      tryIdeas: [
        'Change <code>tickets</code> to <code>100</code> and <code>prize_cost</code> to <code>12</code>.',
        'Test <code>mystery_number = 17</code> to see if <code>% 2 == 0</code> becomes <code>False</code>.',
        'Calculate <code>2 ** 10</code> (2 to the 10th power)!'
      ]
    },
    practice: {
      title: 'Pizza Party & Even Checker',
      instructions:
        'You ordered <code>29</code> slices of pizza for <code>6</code> hungry coders! Calculate the sharing math and check if a number is even.',
      requirements: [
        'Set <code>slices = 29</code> and <code>coders = 6</code>',
        'Calculate <code>slices_each = slices // coders</code>',
        'Calculate <code>leftover = slices % coders</code>',
        'Create <code>is_even</code> that checks whether <code>slices</code> is even using <code>%</code> (should be <code>False</code>)',
        'Print <code>slices_each</code> and <code>leftover</code>'
      ],
      starterCode: `slices = 29
coders = 6

# Calculate slices_each, leftover, and is_even below:
slices_each = 0
leftover = 0
is_even = True

print("Slices each:", slices_each)
print("Leftover:", leftover)
print("Even slices?", is_even)
`,
      hints: [
        'Use <code>//</code> for whole slices per person: <code>slices_each = slices // coders</code>.',
        'Use <code>%</code> for remainder: <code>leftover = slices % coders</code> and <code>is_even = (slices % 2 == 0)</code>.'
      ],
      solution: `slices = 29
coders = 6

slices_each = slices // coders
leftover = slices % coders
is_even = slices % 2 == 0

print("Slices each:", slices_each)
print("Leftover:", leftover)
print("Even slices?", is_even)`,
      check: {
        requireCodePatterns: [
          { pattern: '%', message: 'Be sure to use the % modulus operator in your math!' }
        ],
        testCode: `
assert slices_each == 4, f"slices_each should be 4, got {slices_each}"
assert leftover == 5, f"leftover should be 5, got {leftover}"
assert is_even is False, f"29 is odd, so is_even should be False, got {is_even}"
`,
        successMessage: 'Math genius! 4 slices each with 5 leftover—and you mastered the % operator!'
      }
    },
    quiz: [
      {
        question: 'What does 17 % 5 evaluate to in Python?',
        options: ['3', '3.4', '2', '5'],
        correctIndex: 2,
        explanation: '5 goes into 17 three times (15), leaving a remainder of 2.'
      },
      {
        question: 'If n = 18, what is the result of n % 2 == 0?',
        options: ['0', '9', 'True', 'False'],
        correctIndex: 2,
        explanation: '18 divided by 2 has remainder 0, so 0 == 0 is True!'
      }
    ]
  },

  {
    id: 4,
    stage: 1,
    title: 'Talking to the Computer',
    shortTitle: 'input() & f-strings',
    tagline: 'Ask the user questions with input(), convert text to numbers, and craft sleek f-strings!',
    isProject: false,
    learn: {
      analogyTitle: 'Fill-in-the-Blank Mad Libs',
      analogyText:
        'An <strong>f-string</strong> (formatted string) is like a Mad Libs template: you put an <code>f</code> right before the opening quote, and drop any variable inside curly braces <code>{like_this}</code>. Python automatically fills in the blanks!',
      explanation: [
        'So far our programs only talked <em>at</em> us. With <code>input("Question: ")</code>, the computer pauses and waits for the user to type an answer!',
        '<strong>Important Catch:</strong> <code>input()</code> ALWAYS hands back a <strong>string</strong> (text)—even if the user types <code>12</code>! Before doing math, you must convert (cast) it using <code>int()</code> or <code>float()</code>.',
        'Once you have your variables, use <code>f"Hello {name}, next year you will be {age + 1}!"</code> to print clean, readable messages.'
      ],
      syntaxLabel: 'input(), Casting & f-strings',
      syntaxCode: `name = input("What is your name? ")
age_text = input("How old are you? ")
age = int(age_text)  # Convert string -> int!

next_age = age + 1
print(f"Hi {name}! Next year you will be {next_age} years old!")`,
      takeaways: [
        '<code>input()</code> always returns a <code>str</code>.',
        'Wrap <code>input()</code> in <code>int(...)</code> or <code>float(...)</code> to do math with the answer.',
        'Put an <code>f</code> before quotes (<code>f"Score: {score}"</code>) to plug variables smoothly into text.'
      ]
    },
    explore: {
      intro:
        'Run this Space Age Calculator! When Python reaches <code>input()</code>, an interactive input bar will appear at the bottom of the Terminal.',
      starterCode: `# Interactive Space Weight Calculator
name = input("Astronaut name: ")
earth_weight = float(input("Your weight on Earth (lbs): "))

moon_weight = round(earth_weight * 0.165, 1)
print(f"👨‍🚀 Astronaut {name}, on the Moon you would weigh only {moon_weight} lbs!")
`,
      tryIdeas: [
        'Run it and type your name and a number in the Terminal input bar!',
        'Add a Mars weight line: Mars gravity is about <code>0.38</code> times Earth weight.',
        'Try formatting with an f-string that shows both Earth and Moon weight.'
      ]
    },
    practice: {
      title: 'Birthday Year & Snack Budget',
      instructions:
        'Build an interactive greeter that asks for a user\'s name and age, calculates their age in 10 years, and prints a greeting using an <code>f-string</code>.',
      requirements: [
        'Ask for <code>name = input("Name: ")</code>',
        'Ask for <code>age = int(input("Age: "))</code>',
        'Calculate <code>future_age = age + 10</code>',
        'Print an <code>f-string</code> that includes both <code>{name}</code> and <code>{future_age}</code>'
      ],
      starterCode: `# Ask for name and age, then print their age in 10 years!
name = input("Name: ")
age = int(input("Age: "))

# Calculate future_age and print an f-string:
`,
      hints: [
        'Store the calculation in a variable: <code>future_age = age + 10</code>.',
        'Use an f-string: <code>print(f"Hi {name}, in 10 years you will be {future_age}!")</code>'
      ],
      solution: `name = input("Name: ")
age = int(input("Age: "))
future_age = age + 10
print(f"Hi {name}, in 10 years you will be {future_age}!")`,
      check: {
        mockInputs: ['Maya', '11'],
        requireCodePatterns: [
          { pattern: 'input\\s*\\(', message: 'Use input() to ask the user for their name and age.' },
          { pattern: 'int\\s*\\(', message: 'Convert the age to an integer with int().' },
          { pattern: 'f["\']', message: 'Use an f-string (starting with f"..." or f\'...\') to print your message!' }
        ],
        stdoutContains: ['Maya', '21'],
        testCode: `assert future_age == 21, f"When age is 11, future_age should be 21, got {future_age}"`,
        successMessage: 'Fantastic! Your program talked to Maya, did math, and printed a clean f-string!'
      }
    },
    quiz: [
      {
        question: 'Why does age = input("Age: "); print(age + 5) cause a TypeError?',
        options: [
          'input() is spelled wrong.',
          'input() returns a string, and you cannot add a number to a string without int() or float().',
          'You cannot use + inside print().',
          'Python does not allow numbers larger than 5.'
        ],
        correctIndex: 1,
        explanation: 'input() always returns text (str). Convert it with int(input("Age: ")) first!'
      },
      {
        question: 'If coins = 50, what does print(f"You have {coins} coins!") print?',
        options: [
          'You have {coins} coins!',
          'f"You have 50 coins!"',
          'You have 50 coins!',
          'Error'
        ],
        correctIndex: 2,
        explanation: 'The f before the quotes tells Python to replace {coins} with the value 50.'
      }
    ]
  },

  {
    id: 5,
    stage: 1,
    title: 'Making Decisions',
    shortTitle: 'if / elif / else',
    tagline: 'Teach your programs to think and take different paths using if, elif, and else!',
    isProject: false,
    learn: {
      analogyTitle: 'Fork in the Road Signposts',
      analogyText:
        'An <code>if / elif / else</code> block is like a set of signposts on a hiking trail: Python checks the first sign—if it is <code>True</code>, it walks down that path and skips the rest. If none match, it takes the <code>else</code> path!',
      explanation: [
        'Computers make choices by comparing values with <strong>comparison operators</strong>: <code>==</code> (equal to), <code>!=</code> (not equal), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.',
        'Notice the double equals <code>==</code> for checking equality! Single <code>=</code> puts data into a variable; double <code>==</code> asks "are these equal?"',
        'After the colon <code>:</code>, the code inside each branch MUST be <strong>indented by 4 spaces</strong> (press Tab!).'
      ],
      syntaxLabel: 'Decision Tree Structure',
      syntaxCode: `score = 88

if score >= 90:
    print("Grade: A — Amazing!")
elif score >= 80:
    print("Grade: B — Great job!")
elif score >= 70:
    print("Grade: C — Keep going!")
else:
    print("Keep practicing, you got this!")`,
      proTip:
        '<strong>💡 Pro Tip — Case-Insensitive Input:</strong> In Python, <code>"YES" == "yes"</code> is <code>False</code> because capital letters are different! Add <code>.lower()</code> right onto <code>input()</code>—like <code>answer = input("Play? (yes/no): ").lower()</code>—so typing <code>"YES"</code>, <code>"Yes"</code>, or <code>"yes"</code> all match <code>"yes"</code>! (We will explore even more string tricks in Lesson 10!)',
      takeaways: [
        'Always put a colon <code>:</code> at the end of <code>if</code>, <code>elif</code>, and <code>else</code> lines.',
        'Indent the code under each branch by 4 spaces.',
        'Use <code>==</code> to compare two values (never single <code>=</code> inside an <code>if</code>!).',
        'Use <code>input("...").lower()</code> when comparing text answers so uppercase typing never trips up your <code>if</code> check!'
      ]
    },
    explore: {
      intro:
        'Test this Weather Outfit Advisor! Run it with different temperatures like <code>90</code>, <code>68</code>, and <code>35</code>.',
      starterCode: `# Weather Outfit Advisor
temp = int(input("What is the temperature (°F)? "))

if temp >= 80:
    print("☀️ Hot day! Wear shorts and sunglasses.")
elif temp >= 60:
    print("🌤️ Nice weather! A t-shirt or light hoodie works.")
elif temp >= 40:
    print("🍂 Chilly! Grab a jacket.")
else:
    print("❄️ Freezing! Bundle up with a winter coat!")
`,
      tryIdeas: [
        'Run the code and enter <code>85</code>, then run again and enter <code>30</code>.',
        'Add an extra <code>elif temp >= 100:</code> at the very top for an extreme heat alert!',
        'Notice why order matters: test what happens if <code>temp >= 60</code> came before <code>temp >= 80</code>.'
      ]
    },
    practice: {
      title: 'Arcade Rank Evaluator',
      instructions:
        'Write a program that reads a player\'s <code>score = int(input("Score: "))</code> and prints their trophy rank.',
      requirements: [
        'If <code>score >= 100</code>, print <code>"Gold"</code>',
        'Else if (<code>elif</code>) <code>score >= 50</code>, print <code>"Silver"</code>',
        'Otherwise (<code>else</code>), print <code>"Bronze"</code>'
      ],
      starterCode: `score = int(input("Enter your arcade score: "))

# Write your if / elif / else decision below:
`,
      hints: [
        'Start with <code>if score >= 100:</code> and indent <code>print("Gold")</code> on the next line.',
        'Next add <code>elif score >= 50:</code> -> <code>print("Silver")</code>, and finish with <code>else:</code> -> <code>print("Bronze")</code>.'
      ],
      solution: `score = int(input("Enter your arcade score: "))

if score >= 100:
    print("Gold")
elif score >= 50:
    print("Silver")
else:
    print("Bronze")`,
      check: {
        mockInputs: ['75'],
        requireCodePatterns: [
          { pattern: '\\bif\\b', message: 'Use an if statement.' },
          { pattern: '\\belif\\b', message: 'Use elif for the Silver tier.' },
          { pattern: '\\belse\\s*:', message: 'Use else for the Bronze tier.' }
        ],
        stdoutContains: ['Silver'],
        successMessage: 'Nice decision logic! A score of 75 earned the Silver trophy!'
      }
    },
    quiz: [
      {
        question: 'Which operator checks whether two values are EQUAL in Python?',
        options: ['=', '==', '!=', '==='],
        correctIndex: 1,
        explanation: 'Double equals == compares two values, while single = assigns a variable.'
      },
      {
        question: 'What happens if you forget to indent the code inside an if block?',
        options: [
          'Python guesses what you meant.',
          'Python raises an IndentationError.',
          'The code runs twice.',
          'Nothing happens.'
        ],
        correctIndex: 1,
        explanation: 'Python uses indentation (4 spaces) to know which lines belong inside an if block.'
      }
    ]
  },

  {
    id: 6,
    stage: 1,
    title: 'Logic Gates & Stage 1 Mini-Capstone',
    shortTitle: 'Logic Gates + Park App',
    tagline: 'Combine conditions with and, or, not—then build an Amusement Park Ticket & Height Checker!',
    isProject: true,
    learn: {
      analogyTitle: 'The Roller Coaster Bouncer',
      analogyText:
        'A strict ride bouncer says: "You need a ticket <strong>AND</strong> you must be at least 48 inches tall!" A VIP gate says: "Show a Gold Pass <strong>OR</strong> a Birthday Badge!" That is exactly how Python logic gates work.',
      explanation: [
        'You can combine multiple conditions inside one <code>if</code> statement using three Boolean keywords:',
        '• <code>and</code> — BOTH sides must be <code>True</code>.<br/>• <code>or</code> — At least ONE side must be <code>True</code>.<br/>• <code>not</code> — Flips <code>True</code> to <code>False</code> (and vice versa).',
        'In this Stage 1 Mini-Capstone, you will combine everything from Stage 1 (<code>input</code>, <code>int</code>, <code>f-strings</code>, <code>if/elif/else</code>, and <code>and/or/not</code>) to build the <strong>io Tech Center Amusement Park Ticket &amp; Height Checker</strong>!'
      ],
      syntaxLabel: 'Combining Conditions with and / or / not',
      syntaxCode: `height = 50
has_ticket = True
is_raining = False

if height >= 48 and has_ticket and not is_raining:
    print("🎢 All aboard the Mega Coaster!")
elif height >= 40 or has_ticket:
    print("🎠 You can ride the Carousel!")
else:
    print("🎟️ Please visit the ticket booth first.")`,
      takeaways: [
        '<code>A and B</code> is only <code>True</code> when both A and B are <code>True</code>.',
        '<code>A or B</code> is <code>True</code> if A is <code>True</code>, B is <code>True</code>, or both!',
        '<code>not A</code> reverses a Boolean value.'
      ]
    },
    explore: {
      intro:
        'Explore this Amusement Park Gate Simulator! Try different ages, heights, and pass answers to see how <code>and</code> and <code>or</code> control access.',
      starterCode: `# io Tech Center Amusement Park Gate Demo
print("🎢 Welcome to io Tech Center Wonder Park!")
age = int(input("Enter your age: "))
height = int(input("Enter your height in inches: "))
vip = input("Do you have a VIP pass? (yes/no): ").lower()

if height >= 48 and (age >= 10 or vip == "yes"):
    print("✅ Welcome to the Hyper Loop Coaster!")
elif height >= 36:
    print("🎡 You can enjoy the Ferris Wheel & Bumper Cars!")
else:
    print("🚂 Head to the Kiddie Train Zone!")
`,
      tryIdeas: [
        'Test an 8-year-old who is 50 inches tall WITH a VIP pass (<code>yes</code>) vs WITHOUT (<code>no</code>).',
        'Add a <code>ticket_price</code> variable: kids under 12 pay $15, everyone else pays $25!'
      ]
    },
    practice: {
      title: 'Amusement Park Ticket & Height Checker',
      instructions:
        'Build the Stage 1 Mini-Capstone! Ask for a rider\'s <code>age</code>, <code>height</code> (in inches), and whether they have a ticket (<code>"yes"</code> or <code>"no"</code>), then determine their ticket price and ride eligibility.',
      requirements: [
        'Read <code>age = int(input("Age: "))</code>, <code>height = int(input("Height (in): "))</code>, and <code>has_ticket = input("Has ticket (yes/no): ")</code>',
        'Calculate <code>price</code>: if <code>age &lt; 12</code> then <code>15</code>, else <code>25</code>',
        'Use <code>and</code> to check: if <code>height >= 48 and has_ticket == "yes"</code>, print a message containing <code>"Approved"</code>',
        'Otherwise print a message containing <code>"Denied"</code>',
        'Print the ticket <code>price</code> using an <code>f-string</code>'
      ],
      starterCode: `# Stage 1 Mini-Capstone: Amusement Park Ticket & Height Checker
age = int(input("Age: "))
height = int(input("Height (in): "))
has_ticket = input("Has ticket (yes/no): ")

# 1. Decide ticket price ($15 if age < 12, else $25)
price = 0

# 2. Check ride approval using 'and'

# 3. Print ticket price with an f-string
`,
      hints: [
        'For price: <code>if age < 12: price = 15</code> and <code>else: price = 25</code>.',
        'For approval: <code>if height >= 48 and has_ticket == "yes": print("Approved for Mega Coaster!")</code>.'
      ],
      solution: `age = int(input("Age: "))
height = int(input("Height (in): "))
has_ticket = input("Has ticket (yes/no): ")

if age < 12:
    price = 15
else:
    price = 25

if height >= 48 and has_ticket == "yes":
    print("Approved for Mega Coaster!")
else:
    print("Denied: Need height 48+ inches and a ticket.")

print(f"Ticket price: \${price}")`,
      check: {
        mockInputs: ['10', '52', 'yes'],
        requireCodePatterns: [
          { pattern: '\\band\\b', message: 'Use the `and` logic gate to check both height and ticket!' },
          { pattern: 'f["\']', message: 'Use an f-string to print the ticket price.' }
        ],
        stdoutContains: ['Approved', '15'],
        testCode: `assert price == 15, f"For age 10, price should be 15, got {price}"`,
        successMessage: '🎢 Stage 1 Complete! Your Amusement Park Checker works like a pro!'
      }
    },
    quiz: [
      {
        question: 'If x = 10 and y = 5, what does (x > 8 and y > 10) evaluate to?',
        options: ['True', 'False', '15', 'Error'],
        correctIndex: 1,
        explanation: 'With `and`, BOTH sides must be True. Since y > 10 is False, the whole expression is False.'
      },
      {
        question: 'What does (not False) or False evaluate to?',
        options: ['True', 'False', 'None', 'Error'],
        correctIndex: 0,
        explanation: 'not False becomes True, and True or False is True!'
      }
    ]
  }
];
