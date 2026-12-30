/* ===== JavaScript: lessons and quiz questions ===== */
/* ---- Course content (replace with your Django database later) ---- */

// ALL COURSES: each course has a name, code, colour, icon and lessons
const COURSES = [
  {

    // COURSE: Introduction to Python
    id: "py",
    name: "Introduction to Python",

    // Course code
    code: "PY101",

    // Assignments, one for each unit
    asg: [
      "Student profile card: ask for a name, age and favourite subject, then print a neat profile using f-strings, including one calculation (for example the birth year).",
      "Grade checker: ask for a mark and print Distinction, Pass or Fail using if, elif and else.",
      "Times tables: print the multiplication table for any number the user types, then add a guessing game with a while loop.",
      "Mini calculator: write functions add, subtract, multiply and divide, and a menu that lets the user choose.",
      "Contact book: store names and phone numbers in a dictionary, with options to add, search and list contacts.",
    ],
    color: "#1f4e8c",
    icon: "🐍",
    lessons: [
      {
        u: "Unit 1 · Variables and Data Types",

        // LESSON: Getting started with Python
        t: "Getting started with Python",

        // Lesson explanation shown to the student
        learn: [
          { h: "What is programming?" },
          "Programming means writing step-by-step instructions that a computer follows. A computer does exactly what you write, nothing more and nothing less, so your instructions must be precise. A set of instructions is called a program (or script).",
          { h: "What is Python?" },
          "Python is a popular, beginner-friendly programming language created by Guido van Rossum in 1991. It reads almost like English, so you spend less time fighting strange symbols. It is used for websites (Django, Flask), data science, AI, automation and games.",
          { h: "What you need before you start" },
          "1) Python 3 installed from python.org (on Windows tick 'Add Python to PATH'). 2) A code editor: VS Code is free and recommended. 3) The Python extension inside VS Code. To check the install, open a terminal and type: python --version",
          { h: "Your first program" },
          { c: `print("Hello, Skillora!")` },
          "Save this in a file called hello.py and run it in the terminal with: python hello.py. print() is a function that shows something on the screen. Text inside quotes is called a string.",
          { h: "Comments and errors" },
          "A comment starts with # and is ignored by Python. Use comments to explain your code to yourself and others. When something is wrong, Python shows an error message with the line number. Errors are normal: read the last line of the message, because it tells you what went wrong (for example SyntaxError or NameError).",
          {
            c: `# This is a comment
print("Hello")   # prints Hello
print("Hello"    # SyntaxError: the bracket is missing`,
          },
          { tip: "Python is case-sensitive: Print() is not the same as print()." },
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Write a program that prints your name on one line and your favourite subject on the next line.",
            "print('Sam')\nprint('Computing')",
          ],
        ],

        // Project ideas
        proj: ["Hello-world banner printer"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          [
            "Which command shows text on the screen?",
            ["show()", "print()", "display()"],
            1,
          ],
          ["Which symbol starts a comment in Python?", ["//", "#", "/*"], 1],
          [
            "Python files usually end with which extension?",
            [".py", ".pt", ".python"],
            0,
          ],
          [
            "What is a program?",
            [
              "A set of step-by-step instructions for a computer",
              "A type of keyboard",
              "An error message",
            ],
            0,
          ],
          [
            "Which statement about Python is true?",
            [
              "Print() and print() are the same",
              "Python is case-sensitive",
              "Python needs a semicolon after every line",
            ],
            1,
          ],
          [
            "What does python --version check?",
            [
              "Which Python version is installed",
              "Your internet speed",
              "Your file size",
            ],
            0,
          ],
        ],
      },
      {
        u: "Unit 1 · Variables and Data Types",

        // LESSON: What is a variable?
        t: "What is a variable?",

        // Lesson explanation shown to the student
        learn: [
          { h: "The idea" },
          "A variable is a name that refers to a value stored in the computer's memory. Think of a labelled box: the label is the variable name and the thing inside is the value. Variables let you store information once and reuse it many times instead of typing the same value again and again.",
          {
            c: `student_name = "Sam"
age = 20
print(student_name)
print(age)`,
          },
          { h: "How assignment works" },
          "The equals sign = is the assignment operator. It does not mean 'equal to' as in maths. Python first works out the value on the right side, then stores it under the name on the left. So age = 20 reads as 'age gets 20'.",
          { h: "Changing a variable" },
          "A variable can be given a new value at any time, and the old value is replaced. You can also use the old value to build the new one: score = score + 10 adds 10 to the current score.",
          {
            c: `score = 5
score = score + 10
print(score)   # 15
score += 5     # shortcut for score = score + 5
print(score)   # 20`,
          },
          { h: "Naming rules (you must follow these)" },
          "Use only letters, digits and underscores. A name cannot start with a digit (2name is invalid). No spaces (my name is invalid, my_name is valid). You cannot use reserved words such as if, for, while, class or True. Names are case-sensitive: age, Age and AGE are three different variables.",
          { h: "Naming style (you should follow these)" },
          "Python programmers use snake_case: lowercase words joined by underscores, like total_price. Choose meaningful names: price is better than p. Values that should never change (constants) are written in capital letters by convention, like PI = 3.14.",
          { h: "Dynamic typing and multiple assignment" },
          "Python works out the type of a value by itself, and the same name can later hold a different type. You can assign several variables in one line, or give one value to many names. You can swap two values without a third variable.",
          {
            c: `x = 10          # int
x = "ten"       # now a str
a, b, c = 1, 2, 3
x = y = z = 0
a, b = b, a     # swap
print(type(x))`,
          },
          { h: "Common mistakes" },
          "Using a variable before giving it a value causes a NameError. Writing 20 = age is wrong because the name goes on the left. Mixing letter case (Name and name) also causes NameError.",
          {
            tip: "Read age = 20 out loud as 'age gets 20'. It stops you confusing = with ==.",
          },
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Create variables for your name, age and city, then print them.",
            "name = 'Sam'\nage = 20\ncity = 'Biratnagar'\nprint(name, age, city)",
          ],
          [
            "Swap a = 1 and b = 2 without using a third variable.",
            "a, b = 1, 2\na, b = b, a\nprint(a, b)  # 2 1",
          ],
        ],

        // Project ideas
        proj: ["Personal info card"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          [
            "What is a variable?",
            ["A named reference to a stored value", "A type of loop", "A kind of error"],
            0,
          ],
          [
            "Which is a valid variable name?",
            ["1st_name", "first_name", "first name"],
            1,
          ],
          [
            "What does the = sign do in Python?",
            ["Compares two values", "Assigns a value to a name", "Adds two numbers"],
            1,
          ],
          ["After x = 4 and then x = x + 3, what is x?", ["4", "7", "3"], 1],
          [
            "Are age and Age the same variable?",
            ["Yes", "No, names are case-sensitive", "Only inside functions"],
            1,
          ],
          [
            "What does a, b = 1, 2 do?",
            ["Creates two variables", "Creates a list", "Causes an error"],
            0,
          ],
        ],
      },
      {
        u: "Unit 1 · Variables and Data Types",

        // LESSON: Data types: numbers
        t: "Data types: numbers",

        // Lesson explanation shown to the student
        learn: [
          { h: "What is a data type?" },
          "Every value has a type that decides what you can do with it. You can add two numbers, but you cannot multiply a person's name by another name. Use type(value) to see a type. The basic types are int, float, str and bool. This lesson covers numbers.",
          { h: "int and float" },
          "An int is a whole number: 7, 0, -12. A float has a decimal point: 3.14, -0.5, 2.0. Big numbers can use underscores to be readable: 1_000_000. Note that 5 and 5.0 look alike but are different types.",
          { h: "Arithmetic operators" },
          {
            c: `print(7 + 2)    # 9    addition
print(7 - 2)    # 5    subtraction
print(7 * 2)    # 14   multiplication
print(7 / 2)    # 3.5  division (always a float)
print(7 // 2)   # 3    floor division
print(7 % 2)    # 1    remainder (modulus)
print(2 ** 3)   # 8    power`,
          },
          "The order of operations is like maths: brackets first, then **, then * / // %, then + and -. When unsure, use brackets: (2 + 3) * 4 is 20, but 2 + 3 * 4 is 14.",
          { h: "Useful number tools" },
          "round(3.14159, 2) gives 3.14. abs(-5) gives 5. max(3, 9) gives 9 and min(3, 9) gives 3. Shortcut operators +=, -=, *= and /= update a variable: total += 5.",
          { h: "Common mistakes" },
          "Dividing by zero causes a ZeroDivisionError. Floats can show tiny errors: 0.1 + 0.2 gives 0.30000000000000004 because of how computers store decimals, so use round() when printing.",
          { tip: "Use % to test even or odd: n % 2 == 0 means n is even." },
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Calculate the area and perimeter of a rectangle with width 8 and height 5.",
            "w, h = 8, 5\nprint(w * h)\nprint(2 * (w + h))",
          ],
          [
            "Convert 100 minutes into hours and minutes.",
            "m = 100\nprint(m // 60, m % 60)  # 1 40",
          ],
        ],

        // Project ideas
        proj: ["Bill splitter"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["What type is 3.0?", ["int", "float", "str"], 1],
          ["What is 9 // 2?", ["4", "4.5", "5"], 0],
          ["What is 9 % 4?", ["1", "2", "5"], 0],
          ["What is 2 ** 4?", ["8", "16", "6"], 1],
          ["What is 2 + 3 * 4?", ["20", "14", "24"], 1],
          ["What does 10 / 2 return?", ["5", "5.0", "2"], 1],
        ],
      },
      {
        u: "Unit 1 · Variables and Data Types",

        // LESSON: Data types: strings
        t: "Data types: strings",

        // Lesson explanation shown to the student
        learn: [
          { h: "What is a string?" },
          "A string (type str) is text inside quotes. Single quotes and double quotes both work, and triple quotes allow several lines. You can join strings with + (concatenation), repeat them with *, and count characters with len().",
          {
            c: `first = "Sam"
last = 'Rai'
full = first + " " + last
print(full)        # Sam Rai
print("ha" * 3)    # hahaha
print(len(full))   # 7`,
          },
          { h: "Indexing and slicing" },
          "Each character has a position that starts at 0. Negative numbers count from the end. Slicing text[start:stop] includes start but excludes stop. Strings are immutable: you cannot change one character in place, you must build a new string.",
          {
            c: `word = "python"
print(word[0])      # p
print(word[-1])     # n
print(word[1:4])    # yth
print(word[:2])     # py
print(word[::-1])   # nohtyp (reversed)`,
          },
          { h: "Useful methods" },
          {
            c: `text = "  Hello World  "
print(text.strip())          # removes spaces at both ends
print(text.lower())          # lowercase
print(text.upper())          # UPPERCASE
print(text.replace("World", "Python"))
print("a,b,c".split(","))    # ['a', 'b', 'c']
print("Hello".startswith("He"))   # True`,
          },
          { h: "f-strings" },
          "An f-string lets you place variables inside text. Put the letter f before the quote and write variables inside curly brackets.",
          {
            c: `name = "Sam"
marks = 86.5
print(f"{name} scored {marks}")   # Sam scored 86.5`,
          },
          { h: "Special characters" },
          "Use \\n for a new line and \\t for a tab. To show a quote inside text, use the other kind of quote around it, or put a backslash before it.",
          {
            tip: "Strings and numbers do not mix: 'age: ' + 20 is an error. Use an f-string or str(20).",
          },
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Print the word 'Skillora' reversed and in uppercase.",
            "w = 'Skillora'\nprint(w[::-1].upper())",
          ],
          [
            "Use an f-string to print: Sam is 20 years old.",
            "n, a = 'Sam', 20\nprint(f'{n} is {a} years old')",
          ],
        ],

        // Project ideas
        proj: ["Name tag generator"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["What does 'ab' * 3 give?", ["'ababab'", "'ab3'", "Error"], 0],
          ["What is 'python'[1:4]?", ["pyt", "yth", "ytho"], 1],
          ["What is 'python'[-1]?", ["p", "n", "o"], 1],
          [
            "Which method removes spaces at both ends?",
            ["strip()", "trim()", "cut()"],
            0,
          ],
          [
            "Why does word[0] = 'X' fail?",
            ["Strings are immutable", "Index 0 does not exist", "X is not allowed"],
            0,
          ],
          ["What does len('Sam') return?", ["2", "3", "4"], 1],
        ],
      },
      {
        u: "Unit 1 · Variables and Data Types",

        // LESSON: Booleans, input and type conversion
        t: "Booleans, input and type conversion",

        // Lesson explanation shown to the student
        learn: [
          { h: "Booleans" },
          "A bool has only two values: True and False (capital first letter). They come from comparisons: == (equal), != (not equal), <, >, <= and >=. Combine them with and, or and not.",
          {
            c: `age = 20
print(age >= 18)               # True
print(age == 20 and age < 18)  # False
print(not False)               # True`,
          },
          { h: "Truthy and falsy values" },
          "In conditions Python treats 0, 0.0, empty text, an empty list and None as False. Almost everything else counts as True. So bool('') is False and bool('hi') is True.",
          { h: "Getting input from the user" },
          "input('message') pauses the program, shows the message and returns what the user typed. The result is ALWAYS a string, even if the user types a number.",
          { h: "Type conversion (casting)" },
          "Use int(), float(), str() and bool() to convert between types. int('25') gives 25. int(3.9) gives 3 (it cuts the decimal, it does not round). str(25) gives '25'. int('abc') causes a ValueError.",
          {
            c: `age = int(input("Age: "))
price = float(input("Price: "))
print("Next year you will be", age + 1)
print(type(age), type(price))`,
          },
          { h: "Common mistakes" },
          "Forgetting to convert: '5' + '3' gives '53', not 8. Comparing 5 == '5' gives False because the types differ.",
          {
            tip: "When something prints strangely, run print(type(x)) to check its type.",
          },
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Ask for two numbers and print their sum and average.",
            "a = float(input())\nb = float(input())\nprint(a + b, (a + b) / 2)",
          ],
          [
            "Ask for a birth year and print the approximate age.",
            "y = int(input('Birth year: '))\nprint(2026 - y)",
          ],
        ],

        // Project ideas
        proj: ["Simple calculator"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["What type does input() return?", ["int", "str", "float"], 1],
          ["What is int('7') + 3?", ["10", "'73'", "Error"], 0],
          ["What is '5' + '3'?", ["8", "'53'", "Error"], 1],
          ["Which value is falsy?", ["'hi'", "0", "[1]"], 1],
          ["What is int(3.9)?", ["4", "3", "3.9"], 1],
          ["What does 5 == '5' return?", ["True", "False", "Error"], 1],
        ],
      },
      {
        u: "Unit 2 · Conditions",

        // LESSON: if, elif and else
        t: "if, elif and else",

        // Lesson explanation shown to the student
        learn: [
          "A condition lets the program choose. The code under if runs only when the condition is True. elif checks another condition, and else runs when nothing matched.",
          "Indentation (4 spaces) shows which lines belong to the block, and the line before it ends with a colon.",
          "Combine conditions with and, or, not. Check membership with in, e.g. if 'a' in word.",
        ],

        // Code example
        code: `mark = 72
if mark >= 80:
    print("Distinction")
elif mark >= 50:
    print("Pass")
else:
    print("Fail")`,

        // Questions and answers
        qa: [
          [
            "What is the difference between = and ==?",
            "= stores a value. == compares two values.",
          ],
          ["When does else run?", "When none of the if / elif conditions were True."],
          [
            "What happens if the indentation is wrong?",
            "Python raises an IndentationError or runs the code in the wrong block.",
          ],
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Print 'positive', 'negative' or 'zero' for a number n.",
            "n = 5\nif n > 0:\n    print('positive')\nelif n < 0:\n    print('negative')\nelse:\n    print('zero')",
          ],
          [
            "Print 'leap year' if year is divisible by 4 and not by 100, or by 400.",
            "y = 2024\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print('leap year')",
          ],
        ],

        // Project ideas
        proj: ["Grade calculator", "Rock-paper-scissors"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["Which keyword checks a second condition?", ["elseif", "elif", "else if"], 1],
          ["What ends the if line?", ["a colon :", "a semicolon ;", "nothing"], 0],
        ],
      },
      {
        u: "Unit 3 · Loops",

        // LESSON: for loops and range
        t: "for loops and range",

        // Lesson explanation shown to the student
        learn: [
          "A for loop repeats code for each item in a sequence. range(n) gives 0 to n-1; range(a, b) starts at a and stops before b; range(a, b, step) jumps by step.",
          "You can loop over strings and lists directly: for ch in 'abc'. Use a variable to collect a running total (an accumulator).",
          "Loops inside loops (nested) repeat the inner loop fully for each outer step. Use them for tables and patterns.",
        ],

        // Code example
        code: `total = 0
for i in range(1, 6):
    total += i
print(total)   # 15
for ch in "hey":
    print(ch)`,

        // Questions and answers
        qa: [
          ["What does range(2, 7, 2) produce?", "2, 4, 6"],
          ["How many times does for i in range(5) run?", "5 times (0 to 4)."],
          [
            "What is an accumulator?",
            "A variable that collects a running total or result inside a loop.",
          ],
        ],

        // Coding exercises: question, then solution
        ex: [
          ["Print the numbers 1 to 10.", "for i in range(1, 11):\n    print(i)"],
          [
            "Print the multiplication table of 7 (up to 10).",
            "for i in range(1, 11):\n    print(7, 'x', i, '=', 7 * i)",
          ],
        ],

        // Project ideas
        proj: ["Multiplication table app", "Star pattern printer"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["range(3) gives?", ["1,2,3", "0,1,2", "0,1,2,3"], 1],
          ["Which loop goes over each item in a list?", ["for", "if", "def"], 0],
        ],
      },
      {
        u: "Unit 3 · Loops",

        // LESSON: while loops, break and continue
        t: "while loops, break and continue",

        // Lesson explanation shown to the student
        learn: [
          "A while loop repeats while its condition is True. Use it when you do not know how many repeats you need, like asking until the answer is correct.",
          "Something inside the loop must change the condition, or you get an infinite loop (stop it with Ctrl+C).",
          "break leaves the loop at once. continue skips to the next round.",
        ],

        // Code example
        code: `count = 3
while count > 0:
    print(count)
    count -= 1
print("Go!")
while True:
    word = input("Type quit: ")
    if word == "quit":
        break`,

        // Questions and answers
        qa: [
          [
            "When is while better than for?",
            "When the number of repeats is not known in advance.",
          ],
          ["What causes an infinite loop?", "A condition that never becomes False."],
          [
            "Difference between break and continue?",
            "break ends the loop. continue skips only the current round.",
          ],
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Print 5 down to 1 with while.",
            "n = 5\nwhile n > 0:\n    print(n)\n    n -= 1",
          ],
          [
            "Keep asking for a password until it equals 'python'.",
            "while input('Password: ') != 'python':\n    print('Wrong')",
          ],
        ],

        // Project ideas
        proj: ["Number guessing game", "ATM menu simulator"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["What stops a loop immediately?", ["stop", "break", "exit"], 1],
          [
            "A loop that never ends is called?",
            ["infinite loop", "long loop", "for loop"],
            0,
          ],
        ],
      },
      {
        u: "Unit 4 · Functions",

        // LESSON: Defining and calling functions
        t: "Defining and calling functions",

        // Lesson explanation shown to the student
        learn: [
          "A function is a named block of reusable code. Define it with def and call it by name. Parameters are the inputs in the brackets; return sends a result back.",
          "print() shows a value; return gives it back so you can store or reuse it. A function without return gives None.",
          "Default parameters (def greet(name='friend')) are used when no argument is given. Variables created inside a function are local and disappear when it ends.",
        ],

        // Code example
        code: `def add(a, b=0):
    return a + b

print(add(2, 3))   # 5
print(add(4))      # 4

def greet(name="friend"):
    print("Hello", name)
greet()`,

        // Questions and answers
        qa: [
          [
            "What is the difference between a parameter and an argument?",
            "A parameter is the name in the definition. An argument is the value you pass when calling.",
          ],
          ["What does a function return without a return statement?", "None."],
          [
            "What is a local variable?",
            "A variable created inside a function, usable only there.",
          ],
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Write a function square(n) that returns n squared.",
            "def square(n):\n    return n * n\nprint(square(4))",
          ],
          [
            "Write is_even(n) that returns True or False.",
            "def is_even(n):\n    return n % 2 == 0",
          ],
        ],

        // Project ideas
        proj: ["Calculator built with functions", "Password strength checker"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["Which keyword defines a function?", ["func", "def", "function"], 1],
          ["Which keyword sends a value back?", ["print", "give", "return"], 2],
        ],
      },
      {
        u: "Unit 5 · Lists and Dictionaries",

        // LESSON: Lists
        t: "Lists",

        // Lesson explanation shown to the student
        learn: [
          "A list stores ordered, changeable items: nums = [4, 8, 15]. Index from 0, slice like strings, and use len().",
          "Common methods: append(x) adds at the end, insert(i, x), remove(x), pop() removes the last, sort() orders, reverse(). Use in to check membership.",
          "Loop over a list with for item in nums. A list comprehension builds a new list in one line: [n * 2 for n in nums].",
        ],

        // Code example
        code: `nums = [4, 8, 15]
nums.append(16)
print(nums[0], nums[-1], len(nums))  # 4 16 4
print([n * 2 for n in nums])         # [8, 16, 30, 32]
for n in nums:
    print(n)`,

        // Questions and answers
        qa: [
          ["How do you add an item to a list?", "list.append(item)"],
          ["What is nums[-1]?", "The last item."],
          [
            "Difference between remove() and pop()?",
            "remove(x) deletes by value. pop() deletes by position (the last by default) and returns it.",
          ],
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Find the sum of [3, 5, 7] with a loop.",
            "t = 0\nfor n in [3, 5, 7]:\n    t += n\nprint(t)",
          ],
          [
            "Print the largest item of a list without max().",
            "nums = [3, 9, 2]\nbig = nums[0]\nfor n in nums:\n    if n > big:\n        big = n\nprint(big)",
          ],
        ],

        // Project ideas
        proj: ["To-do list manager", "Shopping cart total"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["What is nums[0] for [5, 6, 7]?", ["5", "6", "7"], 0],
          ["Which method adds to the end?", ["add()", "append()", "push()"], 1],
        ],
      },
      {
        u: "Unit 5 · Lists and Dictionaries",

        // LESSON: Tuples and dictionaries
        t: "Tuples and dictionaries",

        // Lesson explanation shown to the student
        learn: [
          "A tuple is like a list but cannot be changed: point = (3, 4). Use tuples for fixed data.",
          "A dictionary maps keys to values: student = {'name': 'Sam', 'age': 20}. Read with student['name'], add or change with student['age'] = 21, and loop with .items().",
          "Use .get(key, default) to avoid errors for missing keys. Keys must be unique.",
        ],

        // Code example
        code: `student = {"name": "Sam", "age": 20}
student["age"] = 21
print(student["name"], student.get("grade", "N/A"))
for key, value in student.items():
    print(key, value)
point = (3, 4)`,

        // Questions and answers
        qa: [
          [
            "Difference between a list and a tuple?",
            "Lists can be changed (mutable). Tuples cannot (immutable).",
          ],
          [
            "What happens with d['x'] if the key is missing?",
            "KeyError. d.get('x') returns None instead.",
          ],
          [
            "Can two keys in a dictionary be the same?",
            "No. Keys are unique; a repeated key overwrites the old value.",
          ],
        ],

        // Coding exercises: question, then solution
        ex: [
          [
            "Create a dictionary for a book (title, year) and print the title.",
            "book = {'title': 'Python 101', 'year': 2024}\nprint(book['title'])",
          ],
          [
            "Count how many times each letter appears in 'banana'.",
            "counts = {}\nfor ch in 'banana':\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)",
          ],
        ],

        // Project ideas
        proj: ["Contact book", "Word counter"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["Which brackets make a dictionary?", ["[ ]", "{ }", "( )"], 1],
          ["Which is immutable?", ["list", "tuple", "dict"], 1],
        ],
      },
    ],
  },
  {

    // COURSE: Full Stack Development
    id: "fs",
    name: "Full Stack Development",

    // Course code
    code: "FS201",

    // Assignments, one for each unit
    asg: [
      "Build a one-page personal profile with HTML and CSS (header, about section, links, responsive layout).",
      "Design the database tables for an online learning platform (users, courses, lessons) and list the URLs your Django app will need.",
    ],
    color: "#2a6f77",
    icon: "🌐",
    lessons: [
      {
        u: "Unit 1 · Frontend basics",

        // LESSON: HTML and CSS
        t: "HTML and CSS",

        // Lesson explanation shown to the student
        learn:
          "HTML gives a page its structure (headings, links, forms). CSS controls how it looks (colours, spacing, layout). Flexbox and Grid are the main layout tools.",

        // Questions and answers
        qa: [
          [
            "What is the difference between HTML and CSS?",
            "HTML defines content and structure. CSS defines presentation.",
          ],
          ["Which tag creates a link?", "<a href='url'>text</a>"],
          [
            "What does display: flex do?",
            "It lays out child elements in a flexible row or column.",
          ],
        ],

        // Project ideas
        proj: ["Personal portfolio page", "Responsive landing page"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["Which tag is the largest heading?", ["<h6>", "<h1>", "<head>"], 1],
          [
            "CSS stands for?",
            ["Cascading Style Sheets", "Creative Style System", "Computer Style Syntax"],
            0,
          ],
        ],
      },
      {
        u: "Unit 1 · Frontend basics",

        // LESSON: JavaScript Basics
        t: "JavaScript Basics",

        // Lesson explanation shown to the student
        learn:
          "JavaScript makes pages interactive. It reads and changes the DOM and reacts to events like clicks. Use const and let for variables and fetch() to talk to a server.",

        // Questions and answers
        qa: [
          [
            "What is the difference between let and const?",
            "let can be reassigned. const cannot.",
          ],
          [
            "What is the DOM?",
            "A tree of the page's elements that JavaScript can read and change.",
          ],
          [
            "What does fetch() do?",
            "It sends an HTTP request and returns a promise with the response.",
          ],
        ],

        // Project ideas
        proj: ["Click counter game", "Live search filter"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          [
            "Which method selects an element by id?",
            ["getElementById", "findId", "selectId"],
            0,
          ],
          ["Which keyword declares a constant?", ["var", "let", "const"], 2],
        ],
      },
      {
        u: "Unit 2 · Backend",

        // LESSON: Backend and Databases
        t: "Backend and Databases",

        // Lesson explanation shown to the student
        learn:
          "A backend receives requests, runs Python code and talks to a database. Django maps URLs to views, defines tables as models and renders templates. SQL and the Django ORM store and fetch data.",

        // Questions and answers
        qa: [
          [
            "What are models, views and templates in Django?",
            "Models define data tables, views hold the logic and templates render the HTML.",
          ],
          ["What is a primary key?", "A unique ID for each row in a table."],
          ["Name the four CRUD operations.", "Create, Read, Update, Delete."],
        ],

        // Project ideas
        proj: ["Blog with login", "Online learning platform (like this one!)"],

        // Quiz: question, choices, number of the right choice (0 = first)
        quiz: [
          ["Which HTTP method normally creates data?", ["GET", "POST", "DELETE"], 1],
          [
            "Which Django file maps URLs to views?",
            ["urls.py", "models.py", "admin.py"],
            0,
          ],
        ],
      },
    ],
  },
];

/* ---- Extra quiz questions: first answer after the question is the correct one; options are shuffled when the page loads ---- */

// EXTRA QUIZ QUESTIONS, by lesson title. The FIRST choice is the correct one
const EXTRA = {

  // More questions for: Getting started with Python
  "Getting started with Python": [
    ["Which of these is a string?", '"Hello"', "42", "True"],
    [
      "What does a SyntaxError mean?",
      "The code breaks Python's grammar rules",
      "The computer is broken",
      "The file is too big",
    ],
  ],

  // More questions for: What is a variable?
  "What is a variable?": [
    ["Which name follows Python style?", "total_price", "TotalPrice", "total-price"],
    [
      "What does PI = 3.14 (capitals) suggest by convention?",
      "A constant that should not change",
      "A function",
      "An error",
    ],
  ],

  // More questions for: Data types: numbers
  "Data types: numbers": [
    ["What is 7 % 2?", "1", "3", "0"],
    [
      "Which call gives 3.14 from 3.14159?",
      "round(3.14159, 2)",
      "abs(3.14159)",
      "max(3.14159, 2)",
    ],
  ],

  // More questions for: Data types: strings
  "Data types: strings": [
    ["What is 'python'[:2]?", "py", "pyt", "yt"],
    [
      "Which line prints: Sam scored 86 (name='Sam', marks=86)?",
      "print(f'{name} scored {marks}')",
      "print('name scored marks')",
      "print(name scored marks)",
    ],
  ],

  // More questions for: Booleans, input and type conversion
  "Booleans, input and type conversion": [
    ["What does bool('') return?", "False", "True", "Error"],
    ["What is float('2.5') + 1?", "3.5", "'2.51'", "Error"],
  ],

  // More questions for: if, elif and else
  "if, elif and else": [
    [
      "mark = 72. If mark >= 80 prints Distinction, elif mark >= 50 prints Pass, else Fail. What prints?",
      "Pass",
      "Distinction",
      "Fail",
    ],
    ["Which operator means 'not equal'?", "!=", "=!", "<>"],
    ["How many spaces are normally used to indent a block?", "4", "1", "10"],
    ["What is 5 > 3 and 2 > 4?", "False", "True", "Error"],
    [
      "Which line checks if 'a' is inside word?",
      "if 'a' in word:",
      "if 'a' inside word:",
      "if word has 'a':",
    ],
    [
      "Which error appears for a wrongly indented block?",
      "IndentationError",
      "NameError",
      "ZeroDivisionError",
    ],
  ],

  // More questions for: for loops and range
  "for loops and range": [
    ["What does range(1, 4) produce?", "1, 2, 3", "1, 2, 3, 4", "0, 1, 2, 3"],
    ["What does range(0, 10, 5) give?", "0, 5", "0, 5, 10", "5, 10"],
    [
      "What does for ch in 'hi': print(ch) show?",
      "h and i on separate lines",
      "hi on one line",
      "Error",
    ],
    [
      "A loop inside another loop is called?",
      "A nested loop",
      "A double loop",
      "A mirror loop",
    ],
    ["total = 0, then for i in range(1, 4): total += i. What is total?", "6", "10", "3"],
    ["How many times does for i in range(2, 6) run?", "4", "5", "6"],
  ],

  // More questions for: while loops, break and continue
  "while loops, break and continue": [
    [
      "What does continue do?",
      "Skips to the next round of the loop",
      "Ends the loop",
      "Restarts the program",
    ],
    ["n = 3, then while n > 0: n -= 1. What is n at the end?", "0", "1", "-1"],
    ["Which loop suits an unknown number of repeats?", "while", "range", "def"],
    ["How do you stop an infinite loop in the terminal?", "Ctrl+C", "Ctrl+S", "Alt+F4"],
    [
      "What does while True: do?",
      "Repeats until break is used",
      "Runs once",
      "Never runs",
    ],
    [
      "What must change inside a while loop to avoid looping forever?",
      "The variable used in the condition",
      "The comment",
      "The file name",
    ],
  ],

  // More questions for: Defining and calling functions
  "Defining and calling functions": [
    [
      "What does return do?",
      "Sends a value back to the caller",
      "Prints it on the screen",
      "Deletes the function",
    ],
    ["def f(a, b=2): return a * b. What does f(3) give?", "6", "5", "Error"],
    [
      "What are the names inside the brackets of def called?",
      "Parameters",
      "Loops",
      "Modules",
    ],
    ["How do you call a function named greet?", "greet()", "call greet", "def greet"],
    [
      "Where can a local variable be used?",
      "Only inside its function",
      "Everywhere",
      "Only in loops",
    ],
    [
      "Why use functions?",
      "To reuse code instead of repeating it",
      "To make code slower",
      "To avoid variables",
    ],
  ],

  // More questions for: Lists
  Lists: [
    ["What does len([4, 8, 15]) return?", "3", "2", "15"],
    [
      "Which method removes the last item and returns it?",
      "pop()",
      "remove()",
      "delete()",
    ],
    ["What is [n * 2 for n in [1, 2, 3]]?", "[2, 4, 6]", "[1, 2, 3]", "[1, 4, 9]"],
    [
      "What does nums.sort() do?",
      "Puts the list in order",
      "Copies the list",
      "Empties the list",
    ],
    ["What is [1, 2, 3, 4][1:3]?", "[2, 3]", "[1, 2, 3]", "[2, 3, 4]"],
    ["Which line checks if 5 is in nums?", "5 in nums", "nums has 5", "nums.in(5)"],
  ],

  // More questions for: Tuples and dictionaries
  "Tuples and dictionaries": [
    [
      "How do you read the value of key 'name' in student?",
      "student['name']",
      "student.name",
      "student(name)",
    ],
    ["What does d.get('x', 0) return if x is missing?", "0", "KeyError", "None"],
    ["How do you write a tuple with two items?", "(3, 4)", "[3, 4]", "{3, 4}"],
    [
      "What does for k, v in d.items() give you?",
      "Each key with its value",
      "Only keys",
      "Only values",
    ],
    [
      "What happens if you assign the same key twice?",
      "The new value replaces the old one",
      "Both are kept",
      "Error",
    ],
    [
      "Can you change a tuple with t[0] = 9?",
      "No, tuples are immutable",
      "Yes",
      "Only with append()",
    ],
  ],

  // More questions for: HTML and CSS
  "HTML and CSS": [
    ["Which tag creates a paragraph?", "<p>", "<para>", "<pg>"],
    ["Which CSS property changes text colour?", "color", "font-color", "text-style"],
    ["What does <a href='...'> create?", "A link", "An image", "A table"],
    ["Which tag adds an image?", "<img>", "<picture>", "<image-link>"],
    [
      "Which CSS tool lays items out in rows or columns?",
      "Flexbox",
      "Floatbox",
      "Textbox",
    ],
    [
      "Where can CSS live as a separate file?",
      "A .css file linked in the page",
      "A .py file",
      "A .db file",
    ],
  ],

  // More questions for: JavaScript Basics
  "JavaScript Basics": [
    ["Which event fires when a button is clicked?", "click", "press", "tap-run"],
    [
      "What does console.log('hi') do?",
      "Prints hi in the browser console",
      "Shows a pop-up",
      "Saves a file",
    ],
    ["Which keyword declares a variable you can change?", "let", "const", "fix"],
    ["What does === check?", "Equal value and equal type", "Only the type", "Assignment"],
    ["Which one is an array in JavaScript?", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"],
    [
      "What is the DOM?",
      "A tree of page elements JavaScript can change",
      "A database",
      "A CSS file",
    ],
  ],

  // More questions for: Backend and Databases
  "Backend and Databases": [
    [
      "What does SQL stand for?",
      "Structured Query Language",
      "Simple Question List",
      "Server Quick Link",
    ],
    [
      "Which Django file defines database tables?",
      "models.py",
      "urls.py",
      "settings.css",
    ],
    ["Which HTTP method normally reads data?", "GET", "POST", "DELETE"],
    ["What does the R in CRUD stand for?", "Read", "Reset", "Run"],
    [
      "What is a primary key?",
      "A unique ID for each row",
      "A password",
      "A copy of the table",
    ],
    [
      "What does a Django view do?",
      "Holds the logic that handles a request",
      "Draws the database",
      "Installs Python",
    ],
  ],
};

// Shuffle the extra choices and add them to each lesson quiz
COURSES.forEach((c) =>
  c.lessons.forEach((l) =>
    (EXTRA[l.t] || []).forEach((q) => {
      const o = q.slice(1).sort(() => Math.random() - 0.5);
      l.quiz.push([q[0], o, o.indexOf(q[1])]);
    }),
  ),
);