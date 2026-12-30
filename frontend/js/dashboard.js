/* ---- Course content (replace with your Django database later) ---- */
const COURSES=[
{id:"py",name:"Introduction to Python",code:"PY101",asg:["Student profile card: ask for a name, age and favourite subject, then print a neat profile using f-strings, including one calculation (for example the birth year).","Grade checker: ask for a mark and print Distinction, Pass or Fail using if, elif and else.","Times tables: print the multiplication table for any number the user types, then add a guessing game with a while loop.","Mini calculator: write functions add, subtract, multiply and divide, and a menu that lets the user choose.","Contact book: store names and phone numbers in a dictionary, with options to add, search and list contacts."],color:"#1f4e8c",icon:"🐍",lessons:[
{u:"Unit 1 · Variables and Data Types",t:"Getting started with Python",
 learn:[{h:"What is programming?"},"Programming means writing step-by-step instructions that a computer follows. A computer does exactly what you write, nothing more and nothing less, so your instructions must be precise. A set of instructions is called a program (or script).",
 {h:"What is Python?"},"Python is a popular, beginner-friendly programming language created by Guido van Rossum in 1991. It reads almost like English, so you spend less time fighting strange symbols. It is used for websites (Django, Flask), data science, AI, automation and games.",
 {h:"What you need before you start"},"1) Python 3 installed from python.org (on Windows tick 'Add Python to PATH'). 2) A code editor: VS Code is free and recommended. 3) The Python extension inside VS Code. To check the install, open a terminal and type: python --version",
 {h:"Your first program"},{c:`print("Hello, Skillora!")`},"Save this in a file called hello.py and run it in the terminal with: python hello.py. print() is a function that shows something on the screen. Text inside quotes is called a string.",
 {h:"Comments and errors"},"A comment starts with # and is ignored by Python. Use comments to explain your code to yourself and others. When something is wrong, Python shows an error message with the line number. Errors are normal: read the last line of the message, because it tells you what went wrong (for example SyntaxError or NameError).",
 {c:`# This is a comment
print("Hello")   # prints Hello
print("Hello"    # SyntaxError: the bracket is missing`},
 {tip:"Python is case-sensitive: Print() is not the same as print()."}],
 ex:[["Write a program that prints your name on one line and your favourite subject on the next line.","print('Sam')\nprint('Computing')"]],
 proj:["Hello-world banner printer"],
 quiz:[["Which command shows text on the screen?",["show()","print()","display()"],1],["Which symbol starts a comment in Python?",["//","#","/*"],1],["Python files usually end with which extension?",[".py",".pt",".python"],0],["What is a program?",["A set of step-by-step instructions for a computer","A type of keyboard","An error message"],0],["Which statement about Python is true?",["Print() and print() are the same","Python is case-sensitive","Python needs a semicolon after every line"],1],["What does python --version check?",["Which Python version is installed","Your internet speed","Your file size"],0]]},
{u:"Unit 1 · Variables and Data Types",t:"What is a variable?",
 learn:[{h:"The idea"},"A variable is a name that refers to a value stored in the computer's memory. Think of a labelled box: the label is the variable name and the thing inside is the value. Variables let you store information once and reuse it many times instead of typing the same value again and again.",
 {c:`student_name = "Sam"
age = 20
print(student_name)
print(age)`},
 {h:"How assignment works"},"The equals sign = is the assignment operator. It does not mean 'equal to' as in maths. Python first works out the value on the right side, then stores it under the name on the left. So age = 20 reads as 'age gets 20'.",
 {h:"Changing a variable"},"A variable can be given a new value at any time, and the old value is replaced. You can also use the old value to build the new one: score = score + 10 adds 10 to the current score.",
 {c:`score = 5
score = score + 10
print(score)   # 15
score += 5     # shortcut for score = score + 5
print(score)   # 20`},
 {h:"Naming rules (you must follow these)"},"Use only letters, digits and underscores. A name cannot start with a digit (2name is invalid). No spaces (my name is invalid, my_name is valid). You cannot use reserved words such as if, for, while, class or True. Names are case-sensitive: age, Age and AGE are three different variables.",
 {h:"Naming style (you should follow these)"},"Python programmers use snake_case: lowercase words joined by underscores, like total_price. Choose meaningful names: price is better than p. Values that should never change (constants) are written in capital letters by convention, like PI = 3.14.",
 {h:"Dynamic typing and multiple assignment"},"Python works out the type of a value by itself, and the same name can later hold a different type. You can assign several variables in one line, or give one value to many names. You can swap two values without a third variable.",
 {c:`x = 10          # int
x = "ten"       # now a str
a, b, c = 1, 2, 3
x = y = z = 0
a, b = b, a     # swap
print(type(x))`},
 {h:"Common mistakes"},"Using a variable before giving it a value causes a NameError. Writing 20 = age is wrong because the name goes on the left. Mixing letter case (Name and name) also causes NameError.",
 {tip:"Read age = 20 out loud as 'age gets 20'. It stops you confusing = with ==."}],
 ex:[["Create variables for your name, age and city, then print them.","name = 'Sam'\nage = 20\ncity = 'Biratnagar'\nprint(name, age, city)"],["Swap a = 1 and b = 2 without using a third variable.","a, b = 1, 2\na, b = b, a\nprint(a, b)  # 2 1"]],
 proj:["Personal info card"],
 quiz:[["What is a variable?",["A named reference to a stored value","A type of loop","A kind of error"],0],["Which is a valid variable name?",["1st_name","first_name","first name"],1],["What does the = sign do in Python?",["Compares two values","Assigns a value to a name","Adds two numbers"],1],["After x = 4 and then x = x + 3, what is x?",["4","7","3"],1],["Are age and Age the same variable?",["Yes","No, names are case-sensitive","Only inside functions"],1],["What does a, b = 1, 2 do?",["Creates two variables","Creates a list","Causes an error"],0]]},
{u:"Unit 1 · Variables and Data Types",t:"Data types: numbers",
 learn:[{h:"What is a data type?"},"Every value has a type that decides what you can do with it. You can add two numbers, but you cannot multiply a person's name by another name. Use type(value) to see a type. The basic types are int, float, str and bool. This lesson covers numbers.",
 {h:"int and float"},"An int is a whole number: 7, 0, -12. A float has a decimal point: 3.14, -0.5, 2.0. Big numbers can use underscores to be readable: 1_000_000. Note that 5 and 5.0 look alike but are different types.",
 {h:"Arithmetic operators"},{c:`print(7 + 2)    # 9    addition
print(7 - 2)    # 5    subtraction
print(7 * 2)    # 14   multiplication
print(7 / 2)    # 3.5  division (always a float)
print(7 // 2)   # 3    floor division
print(7 % 2)    # 1    remainder (modulus)
print(2 ** 3)   # 8    power`},
 "The order of operations is like maths: brackets first, then **, then * / // %, then + and -. When unsure, use brackets: (2 + 3) * 4 is 20, but 2 + 3 * 4 is 14.",
 {h:"Useful number tools"},"round(3.14159, 2) gives 3.14. abs(-5) gives 5. max(3, 9) gives 9 and min(3, 9) gives 3. Shortcut operators +=, -=, *= and /= update a variable: total += 5.",
 {h:"Common mistakes"},"Dividing by zero causes a ZeroDivisionError. Floats can show tiny errors: 0.1 + 0.2 gives 0.30000000000000004 because of how computers store decimals, so use round() when printing.",
 {tip:"Use % to test even or odd: n % 2 == 0 means n is even."}],
 ex:[["Calculate the area and perimeter of a rectangle with width 8 and height 5.","w, h = 8, 5\nprint(w * h)\nprint(2 * (w + h))"],["Convert 100 minutes into hours and minutes.","m = 100\nprint(m // 60, m % 60)  # 1 40"]],
 proj:["Bill splitter"],
 quiz:[["What type is 3.0?",["int","float","str"],1],["What is 9 // 2?",["4","4.5","5"],0],["What is 9 % 4?",["1","2","5"],0],["What is 2 ** 4?",["8","16","6"],1],["What is 2 + 3 * 4?",["20","14","24"],1],["What does 10 / 2 return?",["5","5.0","2"],1]]},
{u:"Unit 1 · Variables and Data Types",t:"Data types: strings",
 learn:[{h:"What is a string?"},"A string (type str) is text inside quotes. Single quotes and double quotes both work, and triple quotes allow several lines. You can join strings with + (concatenation), repeat them with *, and count characters with len().",
 {c:`first = "Sam"
last = 'Rai'
full = first + " " + last
print(full)        # Sam Rai
print("ha" * 3)    # hahaha
print(len(full))   # 7`},
 {h:"Indexing and slicing"},"Each character has a position that starts at 0. Negative numbers count from the end. Slicing text[start:stop] includes start but excludes stop. Strings are immutable: you cannot change one character in place, you must build a new string.",
 {c:`word = "python"
print(word[0])      # p
print(word[-1])     # n
print(word[1:4])    # yth
print(word[:2])     # py
print(word[::-1])   # nohtyp (reversed)`},
 {h:"Useful methods"},{c:`text = "  Hello World  "
print(text.strip())          # removes spaces at both ends
print(text.lower())          # lowercase
print(text.upper())          # UPPERCASE
print(text.replace("World", "Python"))
print("a,b,c".split(","))    # ['a', 'b', 'c']
print("Hello".startswith("He"))   # True`},
 {h:"f-strings"},"An f-string lets you place variables inside text. Put the letter f before the quote and write variables inside curly brackets.",
 {c:`name = "Sam"
marks = 86.5
print(f"{name} scored {marks}")   # Sam scored 86.5`},
 {h:"Special characters"},"Use \\n for a new line and \\t for a tab. To show a quote inside text, use the other kind of quote around it, or put a backslash before it.",
 {tip:"Strings and numbers do not mix: 'age: ' + 20 is an error. Use an f-string or str(20)."}],
 ex:[["Print the word 'Skillora' reversed and in uppercase.","w = 'Skillora'\nprint(w[::-1].upper())"],["Use an f-string to print: Sam is 20 years old.","n, a = 'Sam', 20\nprint(f'{n} is {a} years old')"]],
 proj:["Name tag generator"],
 quiz:[["What does 'ab' * 3 give?",["'ababab'","'ab3'","Error"],0],["What is 'python'[1:4]?",["pyt","yth","ytho"],1],["What is 'python'[-1]?",["p","n","o"],1],["Which method removes spaces at both ends?",["strip()","trim()","cut()"],0],["Why does word[0] = 'X' fail?",["Strings are immutable","Index 0 does not exist","X is not allowed"],0],["What does len('Sam') return?",["2","3","4"],1]]},
{u:"Unit 1 · Variables and Data Types",t:"Booleans, input and type conversion",
 learn:[{h:"Booleans"},"A bool has only two values: True and False (capital first letter). They come from comparisons: == (equal), != (not equal), <, >, <= and >=. Combine them with and, or and not.",
 {c:`age = 20
print(age >= 18)               # True
print(age == 20 and age < 18)  # False
print(not False)               # True`},
 {h:"Truthy and falsy values"},"In conditions Python treats 0, 0.0, empty text, an empty list and None as False. Almost everything else counts as True. So bool('') is False and bool('hi') is True.",
 {h:"Getting input from the user"},"input('message') pauses the program, shows the message and returns what the user typed. The result is ALWAYS a string, even if the user types a number.",
 {h:"Type conversion (casting)"},"Use int(), float(), str() and bool() to convert between types. int('25') gives 25. int(3.9) gives 3 (it cuts the decimal, it does not round). str(25) gives '25'. int('abc') causes a ValueError.",
 {c:`age = int(input("Age: "))
price = float(input("Price: "))
print("Next year you will be", age + 1)
print(type(age), type(price))`},
 {h:"Common mistakes"},"Forgetting to convert: '5' + '3' gives '53', not 8. Comparing 5 == '5' gives False because the types differ.",
 {tip:"When something prints strangely, run print(type(x)) to check its type."}],
 ex:[["Ask for two numbers and print their sum and average.","a = float(input())\nb = float(input())\nprint(a + b, (a + b) / 2)"],["Ask for a birth year and print the approximate age.","y = int(input('Birth year: '))\nprint(2026 - y)"]],
 proj:["Simple calculator"],
 quiz:[["What type does input() return?",["int","str","float"],1],["What is int('7') + 3?",["10","'73'","Error"],0],["What is '5' + '3'?",["8","'53'","Error"],1],["Which value is falsy?",["'hi'","0","[1]"],1],["What is int(3.9)?",["4","3","3.9"],1],["What does 5 == '5' return?",["True","False","Error"],1]]},
{u:"Unit 2 · Conditions",t:"if, elif and else",
 learn:["A condition lets the program choose. The code under if runs only when the condition is True. elif checks another condition, and else runs when nothing matched.","Indentation (4 spaces) shows which lines belong to the block, and the line before it ends with a colon.","Combine conditions with and, or, not. Check membership with in, e.g. if 'a' in word."],
 code:`mark = 72
if mark >= 80:
    print("Distinction")
elif mark >= 50:
    print("Pass")
else:
    print("Fail")`,
 qa:[["What is the difference between = and ==?","= stores a value. == compares two values."],["When does else run?","When none of the if / elif conditions were True."],["What happens if the indentation is wrong?","Python raises an IndentationError or runs the code in the wrong block."]],
 ex:[["Print 'positive', 'negative' or 'zero' for a number n.","n = 5\nif n > 0:\n    print('positive')\nelif n < 0:\n    print('negative')\nelse:\n    print('zero')"],["Print 'leap year' if year is divisible by 4 and not by 100, or by 400.","y = 2024\nif (y % 4 == 0 and y % 100 != 0) or y % 400 == 0:\n    print('leap year')"]],
 proj:["Grade calculator","Rock-paper-scissors"],
 quiz:[["Which keyword checks a second condition?",["elseif","elif","else if"],1],["What ends the if line?",["a colon :","a semicolon ;","nothing"],0]]},
{u:"Unit 3 · Loops",t:"for loops and range",
 learn:["A for loop repeats code for each item in a sequence. range(n) gives 0 to n-1; range(a, b) starts at a and stops before b; range(a, b, step) jumps by step.","You can loop over strings and lists directly: for ch in 'abc'. Use a variable to collect a running total (an accumulator).","Loops inside loops (nested) repeat the inner loop fully for each outer step. Use them for tables and patterns."],
 code:`total = 0
for i in range(1, 6):
    total += i
print(total)   # 15
for ch in "hey":
    print(ch)`,
 qa:[["What does range(2, 7, 2) produce?","2, 4, 6"],["How many times does for i in range(5) run?","5 times (0 to 4)."],["What is an accumulator?","A variable that collects a running total or result inside a loop."]],
 ex:[["Print the numbers 1 to 10.","for i in range(1, 11):\n    print(i)"],["Print the multiplication table of 7 (up to 10).","for i in range(1, 11):\n    print(7, 'x', i, '=', 7 * i)"]],
 proj:["Multiplication table app","Star pattern printer"],
 quiz:[["range(3) gives?",["1,2,3","0,1,2","0,1,2,3"],1],["Which loop goes over each item in a list?",["for","if","def"],0]]},
{u:"Unit 3 · Loops",t:"while loops, break and continue",
 learn:["A while loop repeats while its condition is True. Use it when you do not know how many repeats you need, like asking until the answer is correct.","Something inside the loop must change the condition, or you get an infinite loop (stop it with Ctrl+C).","break leaves the loop at once. continue skips to the next round."],
 code:`count = 3
while count > 0:
    print(count)
    count -= 1
print("Go!")
while True:
    word = input("Type quit: ")
    if word == "quit":
        break`,
 qa:[["When is while better than for?","When the number of repeats is not known in advance."],["What causes an infinite loop?","A condition that never becomes False."],["Difference between break and continue?","break ends the loop. continue skips only the current round."]],
 ex:[["Print 5 down to 1 with while.","n = 5\nwhile n > 0:\n    print(n)\n    n -= 1"],["Keep asking for a password until it equals 'python'.","while input('Password: ') != 'python':\n    print('Wrong')"]],
 proj:["Number guessing game","ATM menu simulator"],
 quiz:[["What stops a loop immediately?",["stop","break","exit"],1],["A loop that never ends is called?",["infinite loop","long loop","for loop"],0]]},
{u:"Unit 4 · Functions",t:"Defining and calling functions",
 learn:["A function is a named block of reusable code. Define it with def and call it by name. Parameters are the inputs in the brackets; return sends a result back.","print() shows a value; return gives it back so you can store or reuse it. A function without return gives None.","Default parameters (def greet(name='friend')) are used when no argument is given. Variables created inside a function are local and disappear when it ends."],
 code:`def add(a, b=0):
    return a + b

print(add(2, 3))   # 5
print(add(4))      # 4

def greet(name="friend"):
    print("Hello", name)
greet()`,
 qa:[["What is the difference between a parameter and an argument?","A parameter is the name in the definition. An argument is the value you pass when calling."],["What does a function return without a return statement?","None."],["What is a local variable?","A variable created inside a function, usable only there."]],
 ex:[["Write a function square(n) that returns n squared.","def square(n):\n    return n * n\nprint(square(4))"],["Write is_even(n) that returns True or False.","def is_even(n):\n    return n % 2 == 0"]],
 proj:["Calculator built with functions","Password strength checker"],
 quiz:[["Which keyword defines a function?",["func","def","function"],1],["Which keyword sends a value back?",["print","give","return"],2]]},
{u:"Unit 5 · Lists and Dictionaries",t:"Lists",
 learn:["A list stores ordered, changeable items: nums = [4, 8, 15]. Index from 0, slice like strings, and use len().","Common methods: append(x) adds at the end, insert(i, x), remove(x), pop() removes the last, sort() orders, reverse(). Use in to check membership.","Loop over a list with for item in nums. A list comprehension builds a new list in one line: [n * 2 for n in nums]."],
 code:`nums = [4, 8, 15]
nums.append(16)
print(nums[0], nums[-1], len(nums))  # 4 16 4
print([n * 2 for n in nums])         # [8, 16, 30, 32]
for n in nums:
    print(n)`,
 qa:[["How do you add an item to a list?","list.append(item)"],["What is nums[-1]?","The last item."],["Difference between remove() and pop()?","remove(x) deletes by value. pop() deletes by position (the last by default) and returns it."]],
 ex:[["Find the sum of [3, 5, 7] with a loop.","t = 0\nfor n in [3, 5, 7]:\n    t += n\nprint(t)"],["Print the largest item of a list without max().","nums = [3, 9, 2]\nbig = nums[0]\nfor n in nums:\n    if n > big:\n        big = n\nprint(big)"]],
 proj:["To-do list manager","Shopping cart total"],
 quiz:[["What is nums[0] for [5, 6, 7]?",["5","6","7"],0],["Which method adds to the end?",["add()","append()","push()"],1]]},
{u:"Unit 5 · Lists and Dictionaries",t:"Tuples and dictionaries",
 learn:["A tuple is like a list but cannot be changed: point = (3, 4). Use tuples for fixed data.","A dictionary maps keys to values: student = {'name': 'Sam', 'age': 20}. Read with student['name'], add or change with student['age'] = 21, and loop with .items().","Use .get(key, default) to avoid errors for missing keys. Keys must be unique."],
 code:`student = {"name": "Sam", "age": 20}
student["age"] = 21
print(student["name"], student.get("grade", "N/A"))
for key, value in student.items():
    print(key, value)
point = (3, 4)`,
 qa:[["Difference between a list and a tuple?","Lists can be changed (mutable). Tuples cannot (immutable)."],["What happens with d['x'] if the key is missing?","KeyError. d.get('x') returns None instead."],["Can two keys in a dictionary be the same?","No. Keys are unique; a repeated key overwrites the old value."]],
 ex:[["Create a dictionary for a book (title, year) and print the title.","book = {'title': 'Python 101', 'year': 2024}\nprint(book['title'])"],["Count how many times each letter appears in 'banana'.","counts = {}\nfor ch in 'banana':\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts)"]],
 proj:["Contact book","Word counter"],
 quiz:[["Which brackets make a dictionary?",["[ ]","{ }","( )"],1],["Which is immutable?",["list","tuple","dict"],1]]}
]},
{id:"fs",name:"Full Stack Development",code:"FS201",asg:["Build a one-page personal profile with HTML and CSS (header, about section, links, responsive layout).","Design the database tables for an online learning platform (users, courses, lessons) and list the URLs your Django app will need."],color:"#2a6f77",icon:"🌐",lessons:[
 {u:"Unit 1 · Frontend basics",t:"HTML and CSS",
  learn:"HTML gives a page its structure (headings, links, forms). CSS controls how it looks (colours, spacing, layout). Flexbox and Grid are the main layout tools.",
  qa:[["What is the difference between HTML and CSS?","HTML defines content and structure. CSS defines presentation."],["Which tag creates a link?","<a href='url'>text</a>"],["What does display: flex do?","It lays out child elements in a flexible row or column."]],
  proj:["Personal portfolio page","Responsive landing page"],
  quiz:[["Which tag is the largest heading?",["<h6>","<h1>","<head>"],1],["CSS stands for?",["Cascading Style Sheets","Creative Style System","Computer Style Syntax"],0]]},
 {u:"Unit 1 · Frontend basics",t:"JavaScript Basics",
  learn:"JavaScript makes pages interactive. It reads and changes the DOM and reacts to events like clicks. Use const and let for variables and fetch() to talk to a server.",
  qa:[["What is the difference between let and const?","let can be reassigned. const cannot."],["What is the DOM?","A tree of the page's elements that JavaScript can read and change."],["What does fetch() do?","It sends an HTTP request and returns a promise with the response."]],
  proj:["Click counter game","Live search filter"],
  quiz:[["Which method selects an element by id?",["getElementById","findId","selectId"],0],["Which keyword declares a constant?",["var","let","const"],2]]},
 {u:"Unit 2 · Backend",t:"Backend and Databases",
  learn:"A backend receives requests, runs Python code and talks to a database. Django maps URLs to views, defines tables as models and renders templates. SQL and the Django ORM store and fetch data.",
  qa:[["What are models, views and templates in Django?","Models define data tables, views hold the logic and templates render the HTML."],["What is a primary key?","A unique ID for each row in a table."],["Name the four CRUD operations.","Create, Read, Update, Delete."]],
  proj:["Blog with login","Online learning platform (like this one!)"],
  quiz:[["Which HTTP method normally creates data?",["GET","POST","DELETE"],1],["Which Django file maps URLs to views?",["urls.py","models.py","admin.py"],0]]}
]}];

/* ---- Extra quiz questions: first answer after the question is the correct one; options are shuffled when the page loads ---- */
const EXTRA={
"Getting started with Python":[["Which of these is a string?","\"Hello\"","42","True"],["What does a SyntaxError mean?","The code breaks Python's grammar rules","The computer is broken","The file is too big"]],
"What is a variable?":[["Which name follows Python style?","total_price","TotalPrice","total-price"],["What does PI = 3.14 (capitals) suggest by convention?","A constant that should not change","A function","An error"]],
"Data types: numbers":[["What is 7 % 2?","1","3","0"],["Which call gives 3.14 from 3.14159?","round(3.14159, 2)","abs(3.14159)","max(3.14159, 2)"]],
"Data types: strings":[["What is 'python'[:2]?","py","pyt","yt"],["Which line prints: Sam scored 86 (name='Sam', marks=86)?","print(f'{name} scored {marks}')","print('name scored marks')","print(name scored marks)"]],
"Booleans, input and type conversion":[["What does bool('') return?","False","True","Error"],["What is float('2.5') + 1?","3.5","'2.51'","Error"]],
"if, elif and else":[["mark = 72. If mark >= 80 prints Distinction, elif mark >= 50 prints Pass, else Fail. What prints?","Pass","Distinction","Fail"],["Which operator means 'not equal'?","!=","=!","<>"],["How many spaces are normally used to indent a block?","4","1","10"],["What is 5 > 3 and 2 > 4?","False","True","Error"],["Which line checks if 'a' is inside word?","if 'a' in word:","if 'a' inside word:","if word has 'a':"],["Which error appears for a wrongly indented block?","IndentationError","NameError","ZeroDivisionError"]],
"for loops and range":[["What does range(1, 4) produce?","1, 2, 3","1, 2, 3, 4","0, 1, 2, 3"],["What does range(0, 10, 5) give?","0, 5","0, 5, 10","5, 10"],["What does for ch in 'hi': print(ch) show?","h and i on separate lines","hi on one line","Error"],["A loop inside another loop is called?","A nested loop","A double loop","A mirror loop"],["total = 0, then for i in range(1, 4): total += i. What is total?","6","10","3"],["How many times does for i in range(2, 6) run?","4","5","6"]],
"while loops, break and continue":[["What does continue do?","Skips to the next round of the loop","Ends the loop","Restarts the program"],["n = 3, then while n > 0: n -= 1. What is n at the end?","0","1","-1"],["Which loop suits an unknown number of repeats?","while","range","def"],["How do you stop an infinite loop in the terminal?","Ctrl+C","Ctrl+S","Alt+F4"],["What does while True: do?","Repeats until break is used","Runs once","Never runs"],["What must change inside a while loop to avoid looping forever?","The variable used in the condition","The comment","The file name"]],
"Defining and calling functions":[["What does return do?","Sends a value back to the caller","Prints it on the screen","Deletes the function"],["def f(a, b=2): return a * b. What does f(3) give?","6","5","Error"],["What are the names inside the brackets of def called?","Parameters","Loops","Modules"],["How do you call a function named greet?","greet()","call greet","def greet"],["Where can a local variable be used?","Only inside its function","Everywhere","Only in loops"],["Why use functions?","To reuse code instead of repeating it","To make code slower","To avoid variables"]],
"Lists":[["What does len([4, 8, 15]) return?","3","2","15"],["Which method removes the last item and returns it?","pop()","remove()","delete()"],["What is [n * 2 for n in [1, 2, 3]]?","[2, 4, 6]","[1, 2, 3]","[1, 4, 9]"],["What does nums.sort() do?","Puts the list in order","Copies the list","Empties the list"],["What is [1, 2, 3, 4][1:3]?","[2, 3]","[1, 2, 3]","[2, 3, 4]"],["Which line checks if 5 is in nums?","5 in nums","nums has 5","nums.in(5)"]],
"Tuples and dictionaries":[["How do you read the value of key 'name' in student?","student['name']","student.name","student(name)"],["What does d.get('x', 0) return if x is missing?","0","KeyError","None"],["How do you write a tuple with two items?","(3, 4)","[3, 4]","{3, 4}"],["What does for k, v in d.items() give you?","Each key with its value","Only keys","Only values"],["What happens if you assign the same key twice?","The new value replaces the old one","Both are kept","Error"],["Can you change a tuple with t[0] = 9?","No, tuples are immutable","Yes","Only with append()"]],
"HTML and CSS":[["Which tag creates a paragraph?","<p>","<para>","<pg>"],["Which CSS property changes text colour?","color","font-color","text-style"],["What does <a href='...'> create?","A link","An image","A table"],["Which tag adds an image?","<img>","<picture>","<image-link>"],["Which CSS tool lays items out in rows or columns?","Flexbox","Floatbox","Textbox"],["Where can CSS live as a separate file?","A .css file linked in the page","A .py file","A .db file"]],
"JavaScript Basics":[["Which event fires when a button is clicked?","click","press","tap-run"],["What does console.log('hi') do?","Prints hi in the browser console","Shows a pop-up","Saves a file"],["Which keyword declares a variable you can change?","let","const","fix"],["What does === check?","Equal value and equal type","Only the type","Assignment"],["Which one is an array in JavaScript?","[1, 2, 3]","(1, 2, 3)","<1, 2, 3>"],["What is the DOM?","A tree of page elements JavaScript can change","A database","A CSS file"]],
"Backend and Databases":[["What does SQL stand for?","Structured Query Language","Simple Question List","Server Quick Link"],["Which Django file defines database tables?","models.py","urls.py","settings.css"],["Which HTTP method normally reads data?","GET","POST","DELETE"],["What does the R in CRUD stand for?","Read","Reset","Run"],["What is a primary key?","A unique ID for each row","A password","A copy of the table"],["What does a Django view do?","Holds the logic that handles a request","Draws the database","Installs Python"]]
};
COURSES.forEach(c=>c.lessons.forEach(l=>(EXTRA[l.t]||[]).forEach(q=>{const o=q.slice(1).sort(()=>Math.random()-.5);l.quiz.push([q[0],o,o.indexOf(q[1])])})));

/* ---- State (saved in this browser now; becomes a Django database later) ---- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const blank=()=>({xp:0,lp:{py:[],fs:[]},uq:{py:[],fs:[]},up:{py:[],fs:[]},seen:[],log:{},scores:[],asg:{}});
let S=blank(),KEY=null,USER=null;
const save=()=>{try{if(KEY)localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const touch=()=>{S.log[today()]=(S.log[today()]||0)+1;save()};
let view="dash",cur={c:0,p:-1,att:null,msg:""},ex=null,timer=null;
const ranks=["Newbie","Explorer","Coder","Builder","Wizard"],badgeList=[["🏆",100],["🚀",250],["🌟",500]];

/* ---- Unlock rules ---- */
const units=c=>{const m=[];c.lessons.forEach((l,i)=>{let u=m.find(x=>x.n===l.u);if(!u){u={n:l.u,i:[]};m.push(u)}u.i.push(i)});return m};
const uOf=(c,i)=>units(c).findIndex(u=>u.i.includes(i));
const lp=(c,i)=>S.lp[c.id].includes(i);
const unitOpen=(c,u)=>u===0||S.up[c.id].includes(u-1);
const lessonOpen=(c,i)=>{const u=uOf(c,i);return unitOpen(c,u)&&(i===units(c)[u].i[0]||lp(c,i-1))};
const quizOpen=(c,u)=>unitOpen(c,u)&&units(c)[u].i.every(i=>lp(c,i));
const examOpen=(c,u)=>quizOpen(c,u)&&S.uq[c.id].includes(u);
const pct=c=>Math.round((S.lp[c.id].length+S.up[c.id].length)/(c.lessons.length+units(c).length)*100);
function resume(c){const us=units(c);for(let u=0;u<us.length;u++){if(S.up[c.id].includes(u))continue;const l=us[u].i.find(i=>!lp(c,i));return l!==undefined?l:"U"+u}return -1}
function gate(c,p){
  if(p===-1)return "";
  if(typeof p==="number")return lessonOpen(c,p)?"":(unitOpen(c,uOf(c,p))?"Pass the quiz of the previous lesson first.":"Pass the previous unit's quiz and exam first.");
  const m=/^([UQE])(\d+)$/.exec(p),u=+m[2];
  if(!unitOpen(c,u))return "Pass the previous unit's exam first.";
  if(!quizOpen(c,u))return "Pass every lesson quiz in this unit first.";
  if(m[1]==="E"&&!examOpen(c,u))return "Pass the unit quiz first.";
  return "";
}

/* ---- Question pools: unseen questions come first, so a retry is never the same set ---- */
const poolOf=(c,idx)=>idx.flatMap(i=>c.lessons[i].quiz.map((q,k)=>({id:c.id+":"+i+":"+k,q:q[0],o:q[1],a:q[2]})));
const shuf=a=>a.slice().sort(()=>Math.random()-.5);
function mk(k,pool,n){const qs=shuf(pool.filter(q=>!S.seen.includes(q.id))).concat(shuf(pool.filter(q=>S.seen.includes(q.id)))).slice(0,Math.min(n,pool.length));qs.forEach(q=>{if(!S.seen.includes(q.id))S.seen.push(q.id)});save();return{k,qs,ans:[],res:null}}
function newAtt(c,p){
  if(typeof p==="number"&&p>=0)return mk("L",poolOf(c,[p]),5);
  const m=/^([QE])(\d+)$/.exec(String(p));
  return m?mk(m[1],poolOf(c,units(c)[+m[2]].i),m[1]==="E"?8:6):null;
}

/* ---- Views ---- */
function week(){const a=[];for(let i=6;i>=0;i--){const d=new Date(Date.now()-i*864e5).toISOString().slice(0,10);a.push([d,S.log[d]||0])}return a}
function xpHTML(){
  const lv=Math.floor(S.xp/100)+1,into=S.xp%100,wk=week(),n=wk.filter(w=>w[1]).length;
  return `<section class="xp"><h2>Level ${lv} <span class="lvl">${ranks[Math.min(lv-1,4)]}</span></h2><div class="bar"><span style="width:${into}%"></span></div><div class="meta">${into} / 100 XP to level ${lv+1}</div><div class="badges">${badgeList.map(b=>`<span class="${S.xp>=b[1]?"":"lock"}" title="${b[1]} XP">${b[0]}</span>`).join("")}</div><div class="wk">${wk.map(w=>`<i class="${w[1]?"on":""}" title="${w[0]}"></i>`).join("")}</div><div class="meta">Studied ${n} of the last 7 days</div></section>`;
}
function dash(){
  const h=new Date().getHours();
  return `<header class="top"><div><h1>${h<12?"Good morning":h<18?"Good afternoon":"Good evening"}, ${esc(USER.name.split(" ")[0])}</h1><p class="sub">${new Date().toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"})}</p></div>${whoHTML()}</header>
  <div class="layout"><section class="sec-h"><h2>My courses</h2><div class="cards">${COURSES.map((c,i)=>`
   <article class="card"><div class="banner" style="--c:${c.color}"><span>${c.icon}</span></div>
   <div class="body"><h3><a data-a="open" data-c="${i}">${c.name}</a></h3><div class="code">${c.code} &middot; ${units(c).length} units &middot; ${c.lessons.length} lessons</div>
   <div class="prog"><span style="width:${pct(c)}%"></span></div><div class="code">${pct(c)}% complete</div></div>
   <div class="tools"><a data-a="open" data-c="${i}" data-p="-1">Contents</a><a data-a="open" data-c="${i}">Continue</a><a data-a="exams">Exams</a></div></article>`).join("")}</div></section>
  <aside class="side">${xpHTML()}
   <section><h2>To do</h2><ul>${COURSES.map((c,i)=>{const r=resume(c);const t=r===-1?"Course complete 🎉":typeof r==="number"?`Lesson ${r+1}: ${c.lessons[r].t}`:`Unit ${+r.slice(1)+1} review: quiz and exam`;return `<li><span class="dot" style="background:${c.color}"></span><div><a data-a="open" data-c="${i}" data-p="${r}">${esc(t)}</a><div class="meta">${c.code}</div></div></li>`}).join("")}</ul></section>
   <section><h2>Coming up</h2><ul>${COURSES.map(c=>`<li><div><a data-a="exams">Mock exam: ${c.name}</a><div class="meta">${c.code} &middot; timed, 5 minutes</div></div></li>`).join("")}</ul></section>
   <section><h2>Recent feedback</h2><ul>${S.scores.length?S.scores.slice(-3).reverse().map(s=>`<li><div><strong>${esc(s.l)}</strong></div><span class="grade">${s.s}/${s.n}</span></li>`).join(""):'<li class="meta">Finish a quiz to see your scores here.</li>'}</ul></section>
  </aside></div>`;
}
function qHTML(qs,r){
  return qs.map((q,i)=>`<div class="q"><p>${i+1}. ${esc(q[0])}</p>${q[1].map((o,k)=>{const cls=r?(k===q[2]?"good":(r.a[i]===k?"bad":"")):"";return `<label class="${cls}"><input type="radio" name="q${i}" value="${k}" ${r&&r.a[i]===k?"checked":""} ${r?"disabled":""}> ${esc(o)}</label>`}).join("")}</div>`).join("");
}
function testBlock(a){
  const r=a.res;
  return `<div id="quiz"></div>`+a.qs.map((q,i)=>{const sel=a.ans[i];return `<div class="q"><p>${i+1}. ${esc(q.q)}</p>${q.o.map((o,k)=>`<label class="${sel===undefined?"":(k===q.a?"good":(k===sel?"bad":""))}"><input type="radio" name="q${i}" value="${k}" ${sel!==undefined?"disabled":""} ${sel===k?"checked":""}> ${esc(o)}</label>`).join("")}</div>`}).join("")
  +(r?`<div class="res">${r.pass?"✅ Passed":"❌ Not passed yet"}: ${r.s} / ${r.n} correct (you need ${r.need}).</div>${r.pass?"":`<button class="btn pri" data-a="retry">Try again with new questions</button>`}`:`<button class="btn pri" data-a="submitTest">Check my answers</button>`);
}
function learnHTML(L){
  const P=Array.isArray(L.learn)?L.learn:[L.learn];
  return P.map(x=>typeof x==="string"?`<p>${esc(x)}</p>`:x.h?`<h3>${esc(x.h)}</h3>`:x.c?`<pre>${esc(x.c)}</pre>`:`<div class="tip">💡 ${esc(x.tip)}</div>`).join("")+(L.code?`<pre>${esc(L.code)}</pre>`:"");
}
function lessonHTML(C,p){
  const L=C.lessons[p],a=cur.att,u=uOf(C,p),us=units(C)[u],last=p===us.i[us.i.length-1],pass=lp(C,p);
  return `<p class="meta">${esc(L.u)}</p><h2>Lesson ${p+1}: ${esc(L.t)}</h2>${learnHTML(L)}
  ${L.qa?`<h3>❓ Questions and answers</h3>${L.qa.map(q=>`<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}`:""}
  ${L.ex?`<h3>💻 Coding exercises</h3>${L.ex.map(e=>`<details><summary>${esc(e[0])}</summary><pre>${esc(e[1])}</pre></details>`).join("")}`:""}
  <h3>🛠️ Project idea</h3>${L.proj.map(x=>`<div class="proj"><span>🛠️</span>${esc(x)}</div>`).join("")}
  <h3>🎯 Lesson quiz</h3><p class="meta">Pass this quiz to unlock the next ${last?"step (unit review)":"lesson"}. 5 questions each time, and they change every attempt.</p>${a?testBlock(a):""}
  <div class="nextrow">${p>0&&uOf(C,p-1)===u?`<button class="btn" data-a="open" data-c="${cur.c}" data-p="${p-1}">← Previous</button>`:"<span></span>"}${pass?`<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="${last?"U"+u:p+1}">${last?"Unit review →":"Next lesson →"}</button>`:`<span class="meta">Pass the quiz to continue</span>`}</div>`;
}
function unitHTML(C,p){
  const k=p[0],u=+p.slice(1),us=units(C)[u],a=cur.att,sub=S.asg[C.id+":"+u];
  if(k==="Q"||k==="E")return `<p class="meta">${esc(us.n)}</p><h2>${k==="Q"?"📝 Unit quiz":"🎓 Unit exam"}</h2><p class="meta">${k==="Q"?"Pass mark: 60%.":"Pass mark: 70%. Pass this exam to unlock the next unit."} Questions come from every lesson in this unit and change on each attempt.</p>${a?testBlock(a):""}<div class="nextrow"><button class="btn" data-a="open" data-c="${cur.c}" data-p="U${u}">← Unit review</button>${a&&a.res&&a.res.pass?`<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="U${u}">Continue →</button>`:"<span></span>"}</div>`;
  const q=S.uq[C.id].includes(u),e=S.up[C.id].includes(u),nu=units(C)[u+1];
  return `<p class="meta">${esc(us.n)}</p><h2>Unit ${u+1} review</h2>
  <p>Lessons passed: <strong>${us.i.filter(i=>lp(C,i)).length} / ${us.i.length}</strong></p>
  <h3>📌 Assignment</h3><p>${esc((C.asg||[])[u]||"Write a short program that uses what you learned in this unit, and paste it here.")}</p>
  <textarea id="asg" rows="6" placeholder="Paste your code or answer here">${esc(sub?sub.t:"")}</textarea>
  <p><button class="btn pri" data-a="saveAsg" data-u="${u}">${sub?"Update submission":"Submit assignment"}</button> ${sub?`<span class="meta">Submitted on ${sub.d}</span>`:""}</p>
  <h3>📝 Unit quiz</h3><p class="meta">${q?"✅ Passed":quizOpen(C,u)?"Ready.":"🔒 Pass every lesson quiz first."}</p>${quizOpen(C,u)&&!q?`<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="Q${u}">Start unit quiz</button>`:""}${q?`<button class="btn" data-a="open" data-c="${cur.c}" data-p="Q${u}">Practise again</button>`:""}
  <h3>🎓 Unit exam</h3><p class="meta">${e?"✅ Passed":examOpen(C,u)?"Ready.":"🔒 Pass the unit quiz first."}</p>${examOpen(C,u)&&!e?`<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="E${u}">Start unit exam</button>`:""}
  ${e?`<div class="res">🎉 Unit ${u+1} complete! ${nu?"Unit "+(u+2)+" is now unlocked.":"You finished the course."}</div>${nu?`<button class="btn pri" data-a="open" data-c="${cur.c}" data-p="${nu.i[0]}">Start Unit ${u+2} →</button>`:""}`:""}`;
}
function courseV(){
  const C=COURSES[cur.c],us=units(C),p=cur.p;let toc="";
  us.forEach((u,ui)=>{toc+=`<div class="toc-u">${esc(u.n)} ${S.up[C.id].includes(ui)?"✅":""}</div>`;
    u.i.forEach(i=>{toc+=`<button class="les ${p===i?"on":""}" data-a="open" data-c="${cur.c}" data-p="${i}">${lp(C,i)?"✅":lessonOpen(C,i)?"▫️":"🔒"} ${i+1}. ${esc(C.lessons[i].t)}</button>`});
    toc+=`<button class="les ${["U","Q","E"].some(x=>p===x+ui)?"on":""}" data-a="open" data-c="${cur.c}" data-p="U${ui}">${S.up[C.id].includes(ui)?"✅":quizOpen(C,ui)?"📝":"🔒"} Unit ${ui+1} review</button>`});
  const msg=cur.msg?`<div class="res">${esc(cur.msg)}</div>`:"";
  const right=p===-1?`<h2>📖 ${C.name}</h2><p>This course works like a book. Each lesson explains one topic in detail, then gives a short quiz. Pass the lesson quiz (60%) to unlock the next lesson. After the last lesson of a unit, you do the unit assignment, a unit quiz and a unit exam (70%). Passing the exam unlocks the next unit. If you do not pass, you get new questions from the same topics.</p><button class="btn pri" data-a="open" data-c="${cur.c}">Continue where I stopped</button>`:typeof p==="number"?lessonHTML(C,p):unitHTML(C,p);
  return `<header class="top"><div><h1>${C.icon} ${C.name}</h1><p class="sub">${C.code} &middot; ${pct(C)}% complete</p></div></header><div class="cl"><div class="box"><h2>📖 Contents</h2>${toc}</div><div class="box pg">${msg}${right}</div></div>`;
}
const SAMPLE=[["Aarav Sharma",78,6,86,5,"Today"],["Sita Rai",64,5,79,4,"Yesterday"],["Bikash Thapa",41,3,68,2,"2 days ago"],["Anita Gurung",92,7,91,6,"Today"],["Rohan Karki",23,1,52,1,"6 days ago"],["Priya Shrestha",55,4,74,3,"Today"],["Dipesh Limbu",12,0,0,0,"12 days ago"]];
function teachV(){
  const tu=COURSES.reduce((t,c)=>t+units(c).length,0);
  const me=[USER.name+" (you)",Math.round(COURSES.reduce((t,c)=>t+pct(c),0)/COURSES.length),week().filter(w=>w[1]).length,S.scores.length?Math.round(S.scores.reduce((t,s)=>t+s.s/s.n*100,0)/S.scores.length):0,Object.keys(S.asg).length,S.scores.length?"Today":"Not started"];
  const rows=[me].concat(SAMPLE),flag=r=>r[2]===0||(r[3]<60&&r[3]>0)||r[1]<20?["Needs help","bad"]:r[2]<=3?["Slow","mid"]:["On track","ok"];
  const act=rows.filter(r=>r[2]>0).length,avg=Math.round(rows.reduce((t,r)=>t+r[1],0)/rows.length),help=rows.filter(r=>flag(r)[1]==="bad").length,as=rows.reduce((t,r)=>t+r[4],0);
  return `<header class="top"><div><h1>👩‍🏫 Instructor view</h1><p class="sub">Progress, weekly activity, scores and assignments for every student</p></div></header>
  <div class="cl" style="grid-template-columns:1fr"><div class="res">Demo data: the first row is you and updates as you study. The other students are sample data. After Django, every registered student appears here automatically from the database.</div>
  <div class="kpis"><div class="kpi"><b>${rows.length}</b>Students</div><div class="kpi"><b>${act}</b>Active this week</div><div class="kpi"><b>${avg}%</b>Average progress</div><div class="kpi"><b>${help}</b>Need help</div><div class="kpi"><b>${as}</b>Assignments submitted</div></div>
  <div class="box" style="overflow:auto"><table><thead><tr><th>Student</th><th>Progress</th><th>Days studied this week</th><th>Average quiz score</th><th>Assignments (of ${tu})</th><th>Last active</th><th>Status</th></tr></thead><tbody>${rows.map(r=>{const f=flag(r);return `<tr><td><strong>${esc(r[0])}</strong></td><td><div class="prog" style="margin:0;min-width:90px"><span style="width:${r[1]}%"></span></div>${r[1]}%</td><td>${r[2]} / 7</td><td>${r[3]}%</td><td>${r[4]}</td><td>${esc(r[5])}</td><td><span class="tag ${f[1]}">${f[0]}</span></td></tr>`}).join("")}</tbody></table></div></div>`;
}
function examsV(){
  if(ex&&!ex.res)return `<header class="top"><div><h1>📝 ${COURSES[ex.c].name} – mock exam</h1><p class="sub">Answer all questions before time runs out.</p></div><div class="timer" id="timer"></div></header><div class="cl" style="grid-template-columns:1fr"><div class="box">${qHTML(ex.qs)}<button class="btn pri" data-a="submitExam">Finish exam</button></div></div>`;
  if(ex&&ex.res)return `<header class="top"><div><h1>📝 Exam result</h1></div></header><div class="cl" style="grid-template-columns:1fr"><div class="box"><div class="res">You scored ${ex.res.s} / ${ex.qs.length} (+${ex.res.s*15} XP)</div>${qHTML(ex.qs,ex.res)}<button class="btn pri" data-a="exams">Back to exams</button></div></div>`;
  return `<header class="top"><div><h1>📝 Exams</h1><p class="sub">Timed mock exams (practice, any time).</p></div></header><div class="cl" style="grid-template-columns:1fr">${COURSES.map((c,i)=>`<div class="box"><h2>${c.icon} ${c.name}</h2><button class="btn pri" data-a="startExam" data-c="${i}">Start mock exam (5 min)</button><p class="meta">Unit quizzes and unit exams are inside each course, after the lessons.</p></div>`).join("")}</div>`;
}
/* ---- Games: word scramble, code puzzle, predict the output ---- */
const WORDS=[["print","Shows text on the screen"],["string","Text inside quotes"],["integer","A whole number type"],["boolean","Either True or False"],["function","Reusable block made with def"],["dictionary","Stores key and value pairs"],["variable","A named box for a value"],["comment","Starts with # and is ignored"],["append","Adds an item to the end of a list"],["return","Sends a value back from a function"],["range","Makes a sequence of numbers for loops"],["tuple","Like a list but cannot be changed"],["input","Asks the user to type something"],["float","A number with a decimal point"],["indent","Spaces at the start of a line inside a block"]];
const PUZ=[["Print 1 to 3",["for i in range(1, 4):","    print(i)"]],["Grade checker",["mark = 72","if mark >= 50:","    print('Pass')","else:","    print('Fail')"]],["Add function",["def add(a, b):","    return a + b","print(add(2, 3))"]],["Countdown",["n = 3","while n > 0:","    print(n)","    n -= 1","print('Go!')"]],["Count letters",["counts = {}","for ch in 'banana':","    counts[ch] = counts.get(ch, 0) + 1","print(counts)"]],["Even numbers",["nums = [1, 2, 3, 4]","for n in nums:","    if n % 2 == 0:","        print(n)"]]];
const OUT=[["What does print(2 + 3 * 2) show?",["10","8","7"],1],["What does print('ab' * 2) show?",["abab","ab2","Error"],0],["What does print(10 // 3) show?",["3.33","3","1"],1],["What does print(len([4, 8, 15])) show?",["2","3","15"],1],["x = 5, then x += 2, then print(x). What shows?",["52","7","5"],1],["What does print('python'[::-1]) show?",["python","nohtyp","pyth"],1],["What does print(7 % 3) show?",["1","2","0"],0],["What does print(bool(0)) show?",["True","False","0"],1]];
const MISS=[["Make a triangle with 5 rows","tri",5],["Make a pyramid with 4 rows","pyramid",4],["Make a square of size 3","square",3],["Make a countdown triangle with 6 rows","down",6],["Make a pyramid with 6 rows","pyramid",6]];
const pat=(sh,n,s)=>{const r=[];for(let i=1;i<=n;i++)r.push(sh==="tri"?s.repeat(i):sh==="down"?s.repeat(n-i+1):sh==="square"?s.repeat(n):"\u3000".repeat(n-i)+s.repeat(2*i-1));return r.join("\n")};
const patCode=(sh,n,s)=>sh==="tri"?`for i in range(1, ${n+1}):\n    print('${s}' * i)`:sh==="down"?`for i in range(${n}, 0, -1):\n    print('${s}' * i)`:sh==="square"?`for i in range(${n}):\n    print('${s}' * ${n})`:`n = ${n}\nfor i in range(1, n + 1):\n    print(' ' * (n - i) + '${s}' * (2 * i - 1))`;
let G={m:"menu"};
let LV=0;
const TBL="students\nid | name   | city       | marks\n1  | Aarav  | Biratnagar | 78\n2  | Sita   | Dharan     | 64\n3  | Bikash | Biratnagar | 41\n4  | Anita  | Itahari    | 92\n5  | Rohan  | Biratnagar | 23";
OUT.push(["What does print([x*x for x in range(4)]) show?",["[0, 1, 4, 9]","[1, 4, 9, 16]","[0, 1, 2, 3]"],0,1],["d = {'a': 1}. What does print(d.get('b', 5)) show?",["5","None","KeyError"],0,1],["What does print('a,b,c'.split(',')[1]) show?",["b","a,b","c"],0,1],["What does print(list(range(10, 0, -3))) show?",["[10, 7, 4, 1]","[10, 7, 4]","[7, 4, 1]"],0,1],
["def f(n): return 1 if n <= 1 else n * f(n - 1). What is f(4)?",["24","10","12"],0,2],["What does print(0.1 + 0.2 == 0.3) show?",["False","True","Error"],0,2],["a = [1, 2]; b = a; b.append(3). What is a?",["[1, 2, 3]","[1, 2]","Error"],0,2],["What does print(type(5 / 2)) show?",["<class 'float'>","<class 'int'>","<class 'str'>"],0,2]);
const BUG=[["What is the bug?",["The two strings need + or a comma between them","input() cannot take text","print must be capitalised"],0,0,"name = input('Name: ')\nprint('Hello' name)"],
["What is the bug?",["The if line is missing a colon :","age cannot be 20","print needs two brackets"],0,0,"age = 20\nif age >= 18\n    print('Adult')"],
["What is the bug?",["The print line is not indented under for","range(3) is invalid","i is a reserved word"],0,0,"for i in range(3):\nprint(i)"],
["What is the bug?",["Index 3 does not exist, so IndexError","nums cannot hold numbers","print cannot show lists"],0,1,"nums = [1, 2, 3]\nprint(nums[3])"],
["Expected 6 but it prints 3. Why?",["total = n replaces the total; it should be total += n","The list is wrong","range is missing"],0,1,"total = 0\nfor n in [1, 2, 3]:\n    total = n\nprint(total)"],
["This crashes. Why?",["add prints but returns None, so x + 1 fails","add needs three parameters","x is a reserved word"],0,1,"def add(a, b):\n    print(a + b)\nx = add(2, 3)\nprint(x + 1)"],
["inc() crashes with UnboundLocalError. Fix?",["Declare global count inside inc()","Rename inc","Use while instead"],0,2,"count = 0\ndef inc():\n    count += 1\ninc()"],
["Calls share one list between them. Why?",["The default items=[] is created once and reused","append is not allowed","return must come first"],0,2,"def f(x, items=[]):\n    items.append(x)\n    return items"],
["This loop never ends. Why?",["n jumps 1, 4, 7, 10? No: 1, 4, 7, 10 only if start is 1; with start 2 it skips 10, so use n < 10","n += 3 is invalid","while needs else"],0,2,"n = 2\nwhile n != 10:\n    n += 3"]];
BUG[8][1][0]="n goes 2, 5, 8, 11 and never equals 10; use n < 10";
const SQL=[["Which query shows every column of every student?",["SELECT * FROM students;","SELECT ALL students;","GET students;"],0,0,TBL],["Which query lists only names from Biratnagar?",["SELECT name FROM students WHERE city = 'Biratnagar';","SELECT city FROM students WHERE name = 'Biratnagar';","SELECT name WHERE city;"],0,0,TBL],["Which query counts the students?",["SELECT COUNT(*) FROM students;","SELECT SUM(*) FROM students;","COUNT students;"],0,0,TBL],
["Who topped the class? Which query finds the highest marks?",["SELECT MAX(marks) FROM students;","SELECT TOP(marks) FROM students;","SELECT marks FROM students MAX;"],0,1,TBL],["Which query sorts by marks, highest first?",["SELECT * FROM students ORDER BY marks DESC;","SELECT * FROM students SORT marks;","SELECT * FROM students ORDER marks;"],0,1,TBL],["Which query gives students with marks above 50?",["SELECT name FROM students WHERE marks > 50;","SELECT name FROM students HAVING marks > 50 ONLY;","SELECT name > 50;"],0,1,TBL],
["Which query gives the average marks per city?",["SELECT city, AVG(marks) FROM students GROUP BY city;","SELECT city, AVG(marks) FROM students;","SELECT AVG(city) GROUP marks;"],0,2,TBL],["Which query shows cities with more than 2 students?",["SELECT city FROM students GROUP BY city HAVING COUNT(*) > 2;","SELECT city FROM students WHERE COUNT(*) > 2;","SELECT city > 2 FROM students;"],0,2,TBL],["Which query finds students scoring above the average?",["SELECT name FROM students WHERE marks > (SELECT AVG(marks) FROM students);","SELECT name FROM students WHERE marks > AVG(marks);","SELECT name ABOVE AVG;"],0,2,TBL]];
const mix=a=>a.map(q=>{const c=q[1][q[2]],o=shuf(q[1]);return[q[0],o,o.indexOf(c),q[3]||0,q[4]]});
const GM={out:mix(OUT),bug:mix(BUG),sql:mix(SQL)};
const lvPick=g=>shuf(GM[g].map((_,i)=>i).filter(i=>GM[g][i][3]===LV)).slice(0,6);
const spQ=()=>{const p=COURSES.flatMap(c=>c.lessons.flatMap(l=>l.quiz));return p[Math.random()*p.length|0]};
function startSpeed(){const t=()=>{const s=Math.max(0,Math.ceil((G.end-Date.now())/1000)),el=$("#sp");if(el)el.textContent="⏱ "+s+"s";if(s===0&&!G.over){G.over=true;S.xp+=G.sc*5;touch();clearInterval(timer);render()}};timer=setInterval(t,300)}

const gShuf=a=>{let b;do b=shuf(a);while(a.length>1&&b.join()===a.join());return b};
const gPick=(arr,n)=>shuf(arr.map((_,i)=>i)).slice(0,n);
const wSet=()=>{G.t=0;G.rv=false;G.s=gShuf(WORDS[G.o[G.n]][0].split("")).join("")};
const cSet=()=>{G.pool=gShuf(PUZ[G.o[G.n]][1].map((_,i)=>i));G.pick=[]};
function gamesV(){
  const head=`<header class="top"><div><h1>🎮 Games</h1><p class="sub">Puzzles that train your coding brain. Every solved puzzle gives XP.</p></div></header>`,box=h=>`${head}<div class="cl" style="grid-template-columns:1fr"><div class="box pg">${h}</div></div>`,back=`<button class="btn" data-a="go" data-v="games">← All games</button>`,msg=G.msg?`<div class="res">${esc(G.msg)}</div>`:"";
  if(G.m==="menu")return head+`<div class="cl" style="grid-template-columns:1fr"><div><p><strong>Level</strong> ${["Easy","Medium","Hard"].map((t,i)=>`<button class="btn ${LV===i?"pri":""}" data-a="gLv" data-v="${i}">${t}</button>`).join(" ")} <span class="meta">Applies to Predict the output, Bug Hunter and SQL Detective</span></p><div class="cards">`+[["word","🔤","Word scramble","Unscramble Python words using the hint.","#1f4e8c"],["code","🧩","Code puzzle","Put the shuffled lines of code in the right order.","#2a6f77"],["out","🔮","Predict the output","Pick what the code will print.","#4a5a7a"],["lab","🎨","Pattern lab","Create your own designs with loops and see the Python code.","#6b4e2e"],["bug","🐞","Bug Hunter","Find the hidden mistake in the code.","#8a2f35"],["speed","⚡","Speed round","60 seconds. Answer as many questions as you can.","#8a6a1f"],["sql","🗄️","SQL Detective","Pick the right query for each question.","#1f4e8c"]].map(g=>`<article class="card"><div class="banner" style="--c:${g[4]}"><span>${g[1]}</span></div><div class="body"><h3>${g[2]}</h3><div class="code">${g[3]}</div></div><div class="tools"><a data-a="gStart" data-g="${g[0]}">Play</a></div></article>`).join("")+`</div></div></div>`;
  if(G.m==="speed"){if(G.over)return box(`<div class="res">⏱ Time is up! You answered ${G.sc} correctly (+${G.sc*5} XP).</div><button class="btn pri" data-a="gStart" data-g="speed">Play again</button> ${back}`);
    return box(`<p class="meta">Score ${G.sc} · <span class="timer" id="sp">⏱ 60s</span></p><h2>${esc(G.q[0])}</h2>${G.q[1].map((o,k)=>`<button class="ln" data-a="sAns" data-k="${k}">${esc(o)}</button>`).join("")}<p>${back}</p>`)}
  if(G.n>=G.o.length)return box(`${msg}<div class="res">🎉 Finished! You solved ${G.sc} of ${G.o.length}.</div><button class="btn pri" data-a="gStart" data-g="${G.m}">Play again</button> ${back}`);
  const info=`<p class="meta">Question ${G.n+1} of ${G.o.length} · Solved ${G.sc}</p>${msg}`;
  if(G.m==="word"){const w=WORDS[G.o[G.n]];
    if(G.rv)return box(`${info}<h2 style="color:var(--ok);letter-spacing:6px">✅ ${esc(w[0].toUpperCase())}</h2><p>💡 ${esc(w[1])}</p><p class="meta">This is the answer. Remember it, it can come in an exam.</p><button class="btn pri" data-a="wNext">Next word →</button>`);
    return box(`${info}<h2 style="letter-spacing:6px">${esc(G.s.toUpperCase())}</h2><p>💡 Hint: ${esc(w[1])}</p><p class="meta">Tries left: ${3-G.t}</p><input class="gin" id="wIn" autocomplete="off" placeholder="Type the word"><button class="btn pri" data-a="wCheck">Check</button> <button class="btn" data-a="wSkip">Show answer</button><p>${back}</p>`)}
  if(G.m==="lab"){const m=MISS[G.o[G.n]],SY=["⭐","❤️","🔷","🐍","🍕"],SH=[["tri","Triangle"],["down","Countdown"],["pyramid","Pyramid"],["square","Square"]],b=(k,v,t,on)=>`<button class="btn ${on?"pri":""}" data-a="lSet" data-k="${k}" data-v="${v}">${t}</button> `;
    return box(`${info}<h2>🎯 Mission: ${esc(m[0])}</h2><p class="meta">Pick a symbol, a shape and the rows. The Python code changes as you play. Be creative, then press Check mission.</p><p><strong>Symbol</strong> ${SY.map(s=>b("sym",s,s,G.sym===s)).join("")}</p><p><strong>Shape</strong> ${SH.map(h=>b("shape",h[0],h[1],G.shape===h[0])).join("")}</p><p><strong>Rows</strong> ${b("rows","-1","−")}<b> ${G.rows} </b>${b("rows","1","+")}</p><pre style="background:var(--warn);color:var(--text);font-size:22px;line-height:1.3">${esc(pat(G.shape,G.rows,G.sym))}</pre><p class="meta">Python code for your design:</p><pre>${esc(patCode(G.shape,G.rows,G.sym))}</pre><p><button class="btn pri" data-a="lCheck">Check mission</button> ${back}</p>`)}
  if(G.m==="code"){const p=PUZ[G.o[G.n]],L=p[1];
    return box(`${info}<h2>${esc(p[0])}</h2><p class="meta">Tap the lines in the right order. Tap a placed line to remove it.</p><div class="drop">${G.pick.map((i,k)=>`<button class="ln on" data-a="cUnpick" data-k="${k}">${esc(L[i])}</button>`).join("")||'<span class="meta">Your program goes here</span>'}</div>${G.pool.filter(i=>!G.pick.includes(i)).map(i=>`<button class="ln" data-a="cPick" data-k="${i}">${esc(L[i])}</button>`).join("")}<p><button class="btn pri" data-a="cCheck">Check order</button> <button class="btn" data-a="cReset">Reset</button> ${back}</p>`)}
  const q=GM[G.m][G.o[G.n]];
  return box(`${info}<h2>${esc(q[0])}</h2>${q[4]?`<pre>${esc(q[4])}</pre>`:""}${q[1].map((o,k)=>`<button class="ln" data-a="gOut" data-k="${k}">${esc(o)}</button>`).join("")}<p>${back}</p>`);
}
const gWin=xp=>{G.sc++;S.xp+=xp;touch();confetti()};

/* ---- Accounts: sign up, log in, profile, admin (stored in this browser; becomes Django auth later) ---- */
let authMsg="",pMsg="";
const ADMIN_CODE="SKILLORA-ADMIN"; /* demo only: anyone reading this file can see it. Django replaces it later. */
const pr=e=>{try{const p=JSON.parse(localStorage.getItem("skillora_p2_"+e)||"{}");return{xp:p.xp||0,l:Object.values(p.lp||{}).reduce((t,a)=>t+a.length,0)}}catch(x){return{xp:0,l:0}}};
const getU=()=>{try{return JSON.parse(localStorage.getItem("skillora_users2")||"{}")}catch(e){return{}}};
const putU=u=>{try{localStorage.setItem("skillora_users2",JSON.stringify(u))}catch(e){}};
const hashPw=async(p,s)=>{try{const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+p));return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,"0")).join("")}catch(e){let h=5381;for(const c of s+p)h=(h*33^c.charCodeAt(0))>>>0;return"x"+h}};
const goodPw=p=>p.length>=8&&/\d/.test(p)&&/[A-Za-z]/.test(p);
function enter(email){USER=getU()[email];KEY="skillora_p2_"+email;S=blank();try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(blank(),JSON.parse(r))}catch(e){}try{localStorage.setItem("skillora_session2",email)}catch(e){}const a=$("#auth");if(a)a.remove();view="dash";ex=null;cur={c:0,p:-1,att:null,msg:""};G={m:"menu"};render()}
function showAuth(mode){
  let a=$("#auth");if(!a){a=document.createElement("div");a.id="auth";a.className="auth";document.body.appendChild(a)}
  const f=(id,l,t,x)=>`<label for="${id}">${l}</label><input id="${id}" type="${t}" ${x||""}>`,pw=(id,l)=>`<label for="${id}">${l}</label><input class="pw" id="${id}" type="password" autocomplete="${mode==="login"?"current-password":"new-password"}">`,su=mode==="signup";
  const T={login:"Welcome back",signup:"Create your account",reset:"Reset your password"}[mode],B={login:"Log in",signup:"Sign up",reset:"Change password"}[mode];
  a.innerHTML=`<div class="acard"><div class="brand">Skillora</div><h2 style="text-align:center;margin:0 0 4px">${T}</h2><p class="meta" style="text-align:center;margin:0 0 6px">${su?"Join Skillora and start learning today.":mode==="reset"?"Demo only: a real email reset needs the back-end.":"Log in to continue your courses."}</p>${authMsg?`<div class="res">${esc(authMsg)}</div>`:""}${su?f("aName","Full name","text",'autocomplete="name"'):""}${f("aEmail","Email","email",'autocomplete="email"')}${su?`<label for="aRole">I am a</label><select id="aRole"><option value="student">Student</option><option value="instructor">Instructor</option><option value="admin">Admin</option></select><div id="aCodeBox" style="display:none"><label for="aCode">Admin setup code</label><input id="aCode" type="password" autocomplete="off"></div>`:""}${pw("aPw",mode==="reset"?"New password":"Password")}${su?pw("aPw2","Confirm password")+'<p class="meta">At least 8 characters with letters and numbers. To register as Admin you need the admin setup code.</p>':""}<p><button class="btn" type="button" data-a="showPw">👁 Show / hide password</button></p><div class="aerr" id="aerr"></div><button class="btn pri" id="abtn" style="width:100%;margin-top:10px" data-a="${{login:"doLogin",signup:"doSignup",reset:"doReset"}[mode]}">${B}</button><p style="text-align:center;margin:16px 0 0">${mode==="login"?'New here? <a data-a="authMode" data-m="signup">Create an account</a> · <a data-a="authMode" data-m="reset">Forgot password?</a> · <a data-a="resetAll">Reset demo data</a>':'<a data-a="authMode" data-m="login">← Back to log in</a>'}</p></div>`;
  const i=a.querySelector("input");if(i)i.focus();
}
const ini=n=>n.trim().split(/\s+/).filter(Boolean).map((w,i,a)=>i===0||i===a.length-1?w[0].toUpperCase():"").join("");
const whoHTML=()=>`<div class="who"><span class="av">${esc(ini(USER.name))}</span><div><strong>${esc(USER.name)}</strong><div class="meta">${USER.role}</div></div></div>`;
function profileV(){
  const U=USER,lv=Math.floor(S.xp/100)+1;
  return `<header class="top"><div><h1>👤 My profile</h1><p class="sub">Your account details</p></div></header><div class="cl" style="grid-template-columns:1fr"><div class="box pg">${pMsg?`<div class="res">${esc(pMsg)}</div>`:""}<h3>Details</h3><p class="who"><span class="av">${esc(ini(U.name))}</span><strong>${esc(U.name)}</strong> <span class="tag ${U.role==="admin"?"bad":U.role==="instructor"?"mid":"ok"}">${U.role}</span></p><p class="meta">${esc(U.email)} · Member since ${U.created} · Level ${lv} · ${S.xp} XP</p><input class="gin" id="pName" value="${esc(U.name)}" aria-label="Full name"><button class="btn pri" data-a="saveName">Save name</button><h3>Change password</h3><input class="gin" id="pOld" type="password" placeholder="Current password"><input class="gin" id="pNew" type="password" placeholder="New password"><button class="btn pri" data-a="changePw">Change password</button><h3>Session</h3><button class="btn" data-a="logout">Log out</button></div></div>`;
}
function adminV(){
  const U=getU(),L=Object.values(U),n=r=>L.filter(u=>u.role===r).length;
  return `<header class="top"><div><h1>🛡️ Admin panel</h1><p class="sub">Manage every account on the site</p></div></header><div class="cl" style="grid-template-columns:1fr"><div class="kpis"><div class="kpi"><b>${L.length}</b>Accounts</div><div class="kpi"><b>${n("student")}</b>Students</div><div class="kpi"><b>${n("instructor")}</b>Instructors</div><div class="kpi"><b>${n("admin")}</b>Admins</div><div class="kpi"><b>${COURSES.length}</b>Courses</div><div class="kpi"><b>${COURSES.reduce((t,c)=>t+c.lessons.length,0)}</b>Lessons</div><div class="kpi"><b>${COURSES.reduce((t,c)=>t+c.lessons.reduce((x,l)=>x+l.quiz.length,0),0)}</b>Quiz questions</div></div><div class="box" style="overflow:auto"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>XP</th><th>Lessons passed</th><th>Joined</th><th></th></tr></thead><tbody>${L.map(u=>{const me=u.email===USER.email;return `<tr><td><strong>${esc(u.name)}</strong></td><td>${esc(u.email)}</td><td><select data-role="${esc(u.email)}" ${me?"disabled":""}>${["student","instructor","admin"].map(r=>`<option ${u.role===r?"selected":""}>${r}</option>`).join("")}</select></td><td>${pr(u.email).xp}</td><td>${pr(u.email).l}</td><td>${u.created}</td><td>${me?'<span class="meta">You</span>':`<button class="btn" data-a="delUser" data-e="${esc(u.email)}">Remove</button>`}</td></tr>`}).join("")}</tbody></table></div></div>`;
}

/* ---- Render, nav, actions ---- */
function nav(){
  const role=USER?USER.role:"student",items=[["dash","🏠","Home"],["py","🐍","Python"],["fs","🌐","Full Stack"],["games","🎮","Games"],["exams","📝","Exams"],["teach","👩‍🏫","Instructor"]].filter(i=>i[0]!=="teach"||role!=="student").concat(role==="admin"?[["admin","🛡️","Admin"]]:[]);
  $("#nav").innerHTML=`<div class="brand">Skillora</div>`+items.map(i=>`<button class="${(view==="course"?COURSES[cur.c].id:view)===i[0]?"on":""}" data-a="go" data-v="${i[0]}"><span>${i[1]}</span>${i[2]}</button>`).join("")+`<button data-a="theme" style="margin-top:auto"><span>${document.documentElement.dataset.theme==="dark"?"☀️":"🌙"}</span>${document.documentElement.dataset.theme==="dark"?"Day":"Night"}</button>`+`<button class="${view==="profile"?"on":""}" data-a="go" data-v="profile"><span>👤</span>Profile</button><button data-a="logout"><span>🚪</span>Log out</button>`;
}
function startTimer(){const tick=()=>{const s=Math.max(0,Math.round((ex.end-Date.now())/1000)),el=$("#timer");if(el)el.textContent="⏱ "+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");if(s===0)act.submitExam()};timer=setInterval(tick,500)}
const read=n=>Array.from({length:n},(_,i)=>{const r=document.querySelector(`input[name=q${i}]:checked`);return r?+r.value:-1});
function render(keep){const y=scrollY;clearInterval(timer);if(view==="exams"&&ex&&!ex.res)startTimer();if(view==="games"&&G.m==="speed"&&!G.over)startSpeed();$("#main").innerHTML=view==="dash"?dash():view==="course"?courseV():view==="games"?gamesV():view==="profile"?profileV():view==="admin"?adminV():view==="teach"?teachV():examsV();nav();scrollTo(0,keep?y:0);const wi=$("#wIn");if(wi)wi.focus({preventScroll:true})}
const act={
 go:d=>{if(d.v==="exams"){ex=null;view="exams"}else if(["dash","teach","profile","admin"].includes(d.v)){view=d.v;pMsg=""}else if(d.v==="games"){G={m:"menu"};view="games"}else{cur={c:COURSES.findIndex(c=>c.id===d.v),p:-1,att:null,msg:""};view="course"}render()},
 open:d=>{const c=+d.c,C=COURSES[c],p=d.p===undefined?resume(C):(/^-?\d+$/.test(d.p)?+d.p:d.p),g=gate(C,p);view="course";
  if(g){cur={c,p:-1,att:null,msg:"🔒 "+g};render();return}
  cur={c,p,att:newAtt(C,p),msg:""};if(p!==-1)touch();render()},
 retry:()=>{cur.att=newAtt(COURSES[cur.c],cur.p);cur.msg="";render()},
 submitTest:()=>{
  const a=cur.att,C=COURSES[cur.c];if(!a)return;
  if(a.qs.some((_,i)=>a.ans[i]===undefined)){cur.msg="Answer every question first.";render(true);return}
  const s=a.qs.filter((q,i)=>a.ans[i]===q.a).length,n=a.qs.length,need=Math.max(1,Math.round(n*(a.k==="E"?.7:.6))),pass=s>=need;
  a.res={s,n,need,pass};cur.msg="";
  const m=/^[QE](\d+)$/.exec(String(cur.p)),u=m?+m[1]:0;
  S.scores.push({l:C.code+" "+(a.k==="L"?"lesson "+(cur.p+1):"unit "+(u+1)+(a.k==="Q"?" quiz":" exam")),s,n});S.xp+=s*10;
  if(pass){
   if(a.k==="L"&&!lp(C,cur.p)){S.lp[C.id].push(cur.p);S.xp+=30}
   if(a.k==="Q"&&!S.uq[C.id].includes(u)){S.uq[C.id].push(u);S.xp+=50}
   if(a.k==="E"&&!S.up[C.id].includes(u)){S.up[C.id].push(u);S.xp+=100}
   confetti();
  }
  touch();render(true)},
 saveAsg:d=>{const t=($("#asg")||{}).value||"",C=COURSES[cur.c],k=C.id+":"+d.u;
  if(t.trim().length<10){cur.msg="Write or paste your solution first.";render(true);return}
  if(!S.asg[k])S.xp+=20;S.asg[k]={t,d:today()};cur.msg="✅ Assignment submitted (+20 XP the first time).";touch();render(true)},
 exams:()=>{ex=null;view="exams";render()},
 startExam:d=>{const c=+d.c,qs=shuf(COURSES[c].lessons.flatMap(l=>l.quiz)).slice(0,8);ex={c,qs,end:Date.now()+300000,res:null};view="exams";render()},
 submitExam:()=>{if(!ex||ex.res)return;const a=read(ex.qs.length),s=a.filter((v,i)=>v===ex.qs[i][2]).length;ex.res={a,s};S.xp+=s*15;S.scores.push({l:COURSES[ex.c].code+" mock exam",s,n:ex.qs.length});if(s===ex.qs.length)confetti();touch();render()},
 gStart:d=>{G={m:d.g,sc:0,n:0,msg:"",sym:"⭐",shape:"tri",rows:3,o:GM[d.g]?lvPick(d.g):d.g==="speed"?[]:gPick({word:WORDS,code:PUZ,lab:MISS}[d.g],{word:6,code:4,lab:4}[d.g])};if(d.g==="speed"){G.end=Date.now()+60000;G.over=false;G.q=spQ()}if(d.g==="word")wSet();if(d.g==="code")cSet();render()},
 wCheck:()=>{const v=(($("#wIn")||{}).value||"").trim().toLowerCase(),w=WORDS[G.o[G.n]][0];if(v!==w){G.t++;if(G.t>=3){G.rv=true;G.msg="❌ 3 tries used. Here is the answer."}else G.msg="❌ Not yet. Tries left: "+(3-G.t);render(true);return}gWin(10);G.msg="✅ Correct! +10 XP";G.n++;if(G.n<G.o.length)wSet();render(true)},
 wSkip:()=>{G.rv=true;G.msg="Here is the answer.";render(true)},
 cPick:d=>{G.pick.push(+d.k);render(true)},
 cUnpick:d=>{G.pick.splice(+d.k,1);render(true)},
 cReset:()=>{cSet();G.msg="";render(true)},
 cCheck:()=>{const L=PUZ[G.o[G.n]][1];if(G.pick.length<L.length){G.msg="Place every line first.";render(true);return}
  if(G.pick.join()!==L.map((_,i)=>i).join()){G.msg="❌ Not the right order yet. Think about what runs first.";render(true);return}
  gWin(15);G.msg="✅ Solved! +15 XP";G.n++;if(G.n<G.o.length)cSet();render(true)},
 gOut:d=>{const q=GM[G.m][G.o[G.n]];if(+d.k===q[2]){gWin(10);G.msg="✅ Correct! +10 XP"}else G.msg="❌ The right answer was: "+q[1][q[2]];G.n++;render(true)},
 wNext:()=>{G.n++;G.msg="";if(G.n<G.o.length)wSet();render(true)},
 lSet:d=>{if(d.k==="rows")G.rows=Math.max(1,Math.min(9,G.rows+ +d.v));else G[d.k]=d.v;render(true)},
 lCheck:()=>{const m=MISS[G.o[G.n]];if(G.shape===m[1]&&G.rows===m[2]){gWin(20);G.msg="✅ Mission done! +20 XP";G.n++}else G.msg="❌ Not matching the mission yet. Check the shape and the rows.";render(true)},
 sAns:d=>{if(G.over)return;if(+d.k===G.q[2])G.sc++;G.q=spQ();render(true)},
 gLv:d=>{LV=+d.v;render(true)},
 theme:()=>{const n=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=n;try{localStorage.setItem("skillora_theme",n)}catch(e){}nav()},
 authMode:d=>{authMsg="";showAuth(d.m)},
 showPw:()=>document.querySelectorAll("#auth .pw").forEach(i=>i.type=i.type==="password"?"text":"password"),
 doLogin:async()=>{const v=id=>($("#"+id)||{}).value||"",email=v("aEmail").trim().toLowerCase(),u=getU()[email],err=m=>{$("#aerr").textContent=m};
  if(!email||!v("aPw"))return err("Enter your email and password.");
  if(!u||u.hash!==await hashPw(v("aPw"),u.salt))return err("Incorrect email or password.");
  authMsg="";enter(email)},
 doSignup:async()=>{const v=id=>($("#"+id)||{}).value||"",name=v("aName").trim(),email=v("aEmail").trim().toLowerCase(),p=v("aPw"),err=m=>{$("#aerr").textContent=m};
  if(name.length<2)return err("Please enter your full name.");
  if(!/^\S+@\S+\.\S+$/.test(email))return err("Enter a valid email address.");
  if(!goodPw(p))return err("Password needs 8+ characters with letters and numbers.");
  if(p!==v("aPw2"))return err("The two passwords do not match.");
  if(v("aRole")==="admin"&&v("aCode")!==ADMIN_CODE)return err("Wrong admin setup code.");
  const U=getU();if(U[email])return err("This email already has an account. Please log in.");
  const salt=Math.random().toString(36).slice(2),first=!Object.keys(U).length;
  U[email]={name,email,role:v("aRole"),salt,hash:await hashPw(p,salt),created:today()};putU(U);authMsg="";enter(email)},
 doReset:async()=>{const v=id=>($("#"+id)||{}).value||"",email=v("aEmail").trim().toLowerCase(),p=v("aPw"),U=getU(),err=m=>{$("#aerr").textContent=m};
  if(!U[email])return err("No account found with this email.");
  if(!goodPw(p))return err("Password needs 8+ characters with letters and numbers.");
  U[email].hash=await hashPw(p,U[email].salt);putU(U);authMsg="Password changed. Please log in.";showAuth("login")},
 logout:()=>{try{localStorage.removeItem("skillora_session2")}catch(e){}clearInterval(timer);USER=null;KEY=null;S=blank();ex=null;authMsg="You have been logged out.";showAuth("login")},
 saveName:()=>{const n=(($("#pName")||{}).value||"").trim();if(n.length<2){pMsg="Enter a valid name.";render(true);return}const U=getU();U[USER.email].name=n;putU(U);USER=U[USER.email];pMsg="✅ Name updated.";render(true)},
 changePw:async()=>{const o=($("#pOld")||{}).value||"",p=($("#pNew")||{}).value||"",U=getU(),u=U[USER.email];
  if(u.hash!==await hashPw(o,u.salt)){pMsg="Current password is incorrect.";render(true);return}
  if(!goodPw(p)){pMsg="New password needs 8+ characters with letters and numbers.";render(true);return}
  u.hash=await hashPw(p,u.salt);putU(U);pMsg="✅ Password changed.";render(true)},
 delUser:d=>{if(!confirm("Remove this account and its progress?"))return;const U=getU();delete U[d.e];putU(U);try{localStorage.removeItem("skillora_p2_"+d.e)}catch(e){}render(true)},
 resetAll:()=>{if(!confirm("Delete ALL accounts and progress saved in this browser and start fresh?"))return;try{Object.keys(localStorage).filter(k=>k.startsWith("skillora_")&&k!=="skillora_theme").forEach(k=>localStorage.removeItem(k))}catch(e){}authMsg="Everything was cleared. Create a new account.";showAuth("signup")}

};
document.addEventListener("click",e=>{const a=e.target.closest("[data-a]");if(a&&act[a.dataset.a]){e.preventDefault();act[a.dataset.a](a.dataset)}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="wIn")act.wCheck()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.closest&&e.target.closest("#auth")){const b=$("#abtn");if(b)b.click()}});
document.addEventListener("change",e=>{const r=e.target;if(r.id==="aRole"){const b=$("#aCodeBox");if(b)b.style.display=r.value==="admin"?"block":"none"}if(r.dataset&&r.dataset.role&&USER&&USER.role==="admin"){const U=getU();if(U[r.dataset.role]&&r.dataset.role!==USER.email){U[r.dataset.role].role=r.value;putU(U);render(true)}}});
document.addEventListener("change",e=>{const r=e.target,m=/^q(\d+)$/.exec(r.name||""),a=cur.att;if(!m||view!=="course"||!a||a.res)return;a.ans[+m[1]]=+r.value;render(true)});

(()=>{let t=null;try{t=localStorage.getItem("skillora_theme")}catch(e){}if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})();
/* ---- Fun: confetti and welcome screen ---- */
function confetti(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const c=document.createElement("canvas");c.width=innerWidth;c.height=innerHeight;c.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:99";document.body.appendChild(c);
  const g=c.getContext("2d"),cols=["#1f4e8c","#c9a24a","#2e7d5b","#4a5a7a","#0f1b2d"];
  const ps=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight*.35,vx:(Math.random()-.5)*14,vy:-Math.random()*12-4,s:5+Math.random()*6,c:cols[Math.random()*5|0],r:Math.random()*6}));
  let f=0;(function step(){g.clearRect(0,0,c.width,c.height);ps.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);g.restore()});if(++f<90)requestAnimationFrame(step);else c.remove()})();
}
["🐍","🌐","⭐","🚀","🧩","🏆","💡","🎮"].forEach((e,i)=>{const s=document.createElement("span");s.className="fl";s.textContent=e;s.style.cssText=`left:${6+i*12}%;top:${i%2?18:70}%;animation-delay:${i*.7}s`;$("#welcome").appendChild(s)});
$("#startBtn").addEventListener("click",()=>{$("#welcome").classList.add("hide");confetti();setTimeout(()=>$("#welcome").remove(),600)});
{try{Object.keys(localStorage).filter(k=>k.startsWith("skillora_v1")||k==="skillora_users"||k==="skillora_session").forEach(k=>localStorage.removeItem(k))}catch(e){}let ss=null;try{ss=localStorage.getItem("skillora_session2")}catch(e){}if(ss&&getU()[ss])enter(ss);else showAuth("login")}