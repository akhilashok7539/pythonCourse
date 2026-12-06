// PyML Path — "Python to AI/ML Developer" course data, loaded by course.html?c=pyml.
// Lesson fields: id, t (title), m (minutes), b (lesson HTML), c (example code), k (challenge HTML),
// s (solution), ch (Python check run after the learner's code), run: false = can't run in the browser.
(window.PYML_DATA = window.PYML_DATA || {}).pyml = {
    runtime: "python",
    hero: {
        h: "Python to AI/ML developer, one topic at a time",
        p: "Read a short lesson, run real Python, NumPy, Pandas and scikit-learn right in your browser, solve the challenge, then mark it complete."
    },
    band: {h: "Runs on real Python", p: "The first run loads Python (about 10 MB, once). Topics marked \"read & run in Colab\" need PyTorch or API keys, so run those locally.", href: "#interview", btn: "See the 90-day plan"},
    M: [
                {
                    id: "py", t: "Python Foundations", d: "Syntax, data types, control flow and functions — the base of everything.", L: [
                        {
                            id: "vars", t: "Variables & data types", m: 15, b: `<p>A variable is a name pointing to a value. Python figures out the type for you: <code>int</code> (whole numbers), <code>float</code> (decimals), <code>str</code> (text), <code>bool</code> (True/False) and <code>None</code> (nothing).</p><ul><li><code>type(x)</code> tells you the type.</li><li>Convert with <code>int()</code>, <code>float()</code>, <code>str()</code>.</li><li>f-strings format text: <code>f"Hi {name}"</code>.</li><li>Operators: <code>+ - * /</code>, floor division <code>//</code>, remainder <code>%</code>, power <code>**</code>.</li></ul><div class="tip">Names use snake_case: <code>monthly_salary</code>, not <code>MonthlySalary</code>.</div>`,
                            c: `name = "Asha"
age = 29
height = 1.62
is_dev = True

print(type(age), type(height), type(name), type(is_dev))
print(f"{name} is {age} years old")
print(17 // 5, 17 % 5, 2 ** 10)`,
                            k: "Create <code>price = 499.0</code> and <code>qty = 3</code>. Store the total in <code>total</code> and print it as <code>Total: 1497.0</code>.",
                            s: `price = 499.0
qty = 3
total = price * qty
print(f"Total: {total}")`, ch: `assert total == 1497.0, "total should be 1497.0"`
                        },
                        {
                            id: "str", t: "Strings", m: 15, b: `<p>Strings are immutable sequences of characters. You can index (<code>s[0]</code>), slice (<code>s[1:4]</code>, <code>s[::-1]</code>) and call methods.</p><ul><li><code>.upper() .lower() .strip() .split() .replace()</code></li><li><code>" ".join(list)</code> glues a list into one string.</li><li><code>"py" in s</code> checks membership.</li><li><code>len(s)</code> gives length.</li></ul>`,
                            c: `s = "  Machine Learning with Python  "
clean = s.strip()
print(clean.upper())
print(clean.split())
print(clean[::-1])
print("Python" in clean, len(clean))`,
                            k: "Given <code>email = \" Dev.Kumar@Mail.com \"</code>, produce <code>username</code> = the lowercase part before <code>@</code> with spaces removed (<code>dev.kumar</code>).",
                            s: `email = " Dev.Kumar@Mail.com "
username = email.strip().lower().split("@")[0]
print(username)`, ch: `assert username == "dev.kumar"`
                        },
                        {
                            id: "lists", t: "Lists & tuples", m: 20, b: `<p>A <b>list</b> is an ordered, changeable collection: <code>[1, 2, 3]</code>. A <b>tuple</b> is the same but unchangeable: <code>(1, 2)</code>.</p><ul><li>Add: <code>.append(x)</code>, <code>.extend(list)</code>, <code>.insert(i, x)</code></li><li>Remove: <code>.pop()</code>, <code>.remove(x)</code></li><li><code>sorted(lst)</code> returns a new list; <code>lst.sort()</code> sorts in place.</li><li><code>sum() min() max() len()</code> work on lists of numbers.</li><li>Unpack: <code>a, b = (1, 2)</code></li></ul>`,
                            c: `scores = [72, 88, 95, 61, 79]
scores.append(90)
print(sorted(scores, reverse=True))
print("avg:", sum(scores) / len(scores))
top3 = sorted(scores)[-3:]
print("top 3:", top3)
point = (3, 4)
x, y = point
print(x, y)`,
                            k: "From <code>nums = [5, 3, 8, 1, 9, 2]</code> build <code>result</code> = the list sorted ascending with the smallest and largest removed.",
                            s: `nums = [5, 3, 8, 1, 9, 2]
result = sorted(nums)[1:-1]
print(result)`, ch: `assert result == [2, 3, 5, 8]`
                        },
                        {
                            id: "dicts", t: "Dictionaries & sets", m: 20, b: `<p>A <b>dict</b> maps keys to values: <code>{"name": "Ravi", "age": 30}</code>. It's the most useful structure in real code — JSON, configs, records.</p><ul><li>Read safely: <code>d.get("key", default)</code></li><li>Loop: <code>for k, v in d.items():</code></li><li>A <b>set</b> holds unique items: <code>set([1,1,2]) → {1, 2}</code>; supports <code>| & -</code>.</li></ul>`,
                            c: `employee = {"name": "Ravi", "dept": "Benefits", "skills": ["python", "sql"]}
employee["skills"].append("ml")
print(employee.get("salary", "not set"))
for k, v in employee.items():
    print(k, "->", v)

a = {"python", "sql", "excel"}
b = {"python", "ml", "sql"}
print(a & b, a | b, a - b)`,
                            k: "Count each word in <code>text = \"ai ml ai python ml ai\"</code> into a dict named <code>counts</code> (e.g. <code>counts[\"ai\"] == 3</code>).",
                            s: `text = "ai ml ai python ml ai"
counts = {}
for w in text.split():
    counts[w] = counts.get(w, 0) + 1
print(counts)`, ch: `assert counts == {"ai": 3, "ml": 2, "python": 1}`
                        },
                        {
                            id: "flow", t: "Conditions & loops", m: 20, b: `<p><code>if / elif / else</code> picks a branch. <code>for</code> loops over anything iterable; <code>while</code> loops until a condition is false.</p><ul><li><code>range(start, stop, step)</code></li><li><code>enumerate(lst)</code> gives index + item; <code>zip(a, b)</code> pairs two lists.</li><li><code>break</code> exits, <code>continue</code> skips to the next round.</li></ul>`,
                            c: `for i, lang in enumerate(["python", "sql", "java"], start=1):
    print(i, lang)

marks = 82
if marks >= 90:
    grade = "A"
elif marks >= 75:
    grade = "B"
else:
    grade = "C"
print("grade", grade)

n = 0
while n < 3:
    n += 1
print("n =", n)`,
                            k: "Classic FizzBuzz: build a list <code>out</code> for 1..15 where multiples of 3 are <code>\"Fizz\"</code>, of 5 are <code>\"Buzz\"</code>, of both <code>\"FizzBuzz\"</code>, else the number.",
                            s: `out = []
for i in range(1, 16):
    if i % 15 == 0: out.append("FizzBuzz")
    elif i % 3 == 0: out.append("Fizz")
    elif i % 5 == 0: out.append("Buzz")
    else: out.append(i)
print(out)`, ch: `assert out[2]=="Fizz" and out[4]=="Buzz" and out[14]=="FizzBuzz" and out[0]==1 and len(out)==15`
                        },
                        {
                            id: "funcs", t: "Functions", m: 25, b: `<p>Functions package logic you can reuse and test. Use <code>def</code>, parameters, and <code>return</code>.</p><ul><li>Default values: <code>def f(x, rate=0.1)</code></li><li>Keyword args: <code>f(x=5, rate=0.2)</code></li><li><code>*args</code> collects extra positional args, <code>**kwargs</code> extra named ones.</li><li>Write a docstring — the first line inside the function.</li></ul><div class="tip">Small functions that do one thing are the single best habit for clean ML code later.</div>`,
                            c: `def net_pay(gross, tax_rate=0.2, bonus=0):
    """Return pay after tax plus bonus."""
    return gross * (1 - tax_rate) + bonus

print(net_pay(50000))
print(net_pay(50000, bonus=5000))

def average(*nums):
    return sum(nums) / len(nums) if nums else 0
print(average(4, 8, 15, 16, 23, 42))`,
                            k: "Write <code>is_palindrome(s)</code> that ignores case and spaces. <code>is_palindrome(\"Never odd or even\")</code> → <code>True</code>.",
                            s: `def is_palindrome(s):
    t = s.replace(" ", "").lower()
    return t == t[::-1]
print(is_palindrome("Never odd or even"))`, ch: `assert is_palindrome("Never odd or even") is True
assert is_palindrome("Python") is False`},
                        {
                            id: "comp", t: "Comprehensions", m: 15, b: `<p>Comprehensions build collections in one readable line — everywhere in data code.</p><ul><li>List: <code>[x*x for x in nums if x > 0]</code></li><li>Dict: <code>{k: v for k, v in pairs}</code></li><li>Set: <code>{w.lower() for w in words}</code></li><li>Generator: <code>sum(x*x for x in nums)</code> — no list stored in memory.</li></ul>`,
                            c: `nums = [-2, 5, 0, 7, -1, 3]
squares = [n*n for n in nums if n > 0]
print(squares)
lengths = {w: len(w) for w in ["numpy", "pandas", "torch"]}
print(lengths)
print(sum(n for n in nums if n % 2))`,
                            k: "From <code>names = [\"asha\", \"ravi\", \"meera\", \"jo\"]</code> make <code>caps</code>: a dict of Capitalized name → length, only for names longer than 2 letters.",
                            s: `names = ["asha", "ravi", "meera", "jo"]
caps = {n.capitalize(): len(n) for n in names if len(n) > 2}
print(caps)`, ch: `assert caps == {"Asha": 4, "Ravi": 4, "Meera": 5}`
                        },
                        {
                            id: "errors", t: "Errors & exceptions", m: 15, b: `<p>Programs fail; good programs fail gracefully. Wrap risky code in <code>try</code> and handle specific errors.</p><ul><li><code>try / except ValueError / else / finally</code></li><li><code>raise ValueError("message")</code> to signal bad input.</li><li>Read tracebacks bottom-up: the last line names the error.</li></ul>`,
                            c: `def to_int(s):
    try:
        return int(s)
    except ValueError:
        print(f"'{s}' is not a number")
        return None
    finally:
        pass

print(to_int("42"), to_int("4x2"))

def withdraw(balance, amt):
    if amt > balance:
        raise ValueError("insufficient funds")
    return balance - amt
try:
    withdraw(100, 500)
except ValueError as e:
    print("Error:", e)`,
                            k: "Write <code>safe_div(a, b)</code> that returns <code>a / b</code>, or <code>None</code> when b is zero (catch <code>ZeroDivisionError</code>).",
                            s: `def safe_div(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None`, ch: `assert safe_div(10, 4) == 2.5 and safe_div(1, 0) is None`
                        },
                        {
                            id: "files", t: "Files, JSON & modules", m: 20, b: `<p>Read and write files with <code>with open(path) as f:</code> — the file closes automatically. JSON is the language of APIs: <code>json.dumps()</code> / <code>json.loads()</code>. Import code with <code>import math</code> or <code>from collections import Counter</code>.</p><ul><li>Standard library gems: <code>os, pathlib, json, csv, datetime, collections, itertools, random, math</code></li><li>Install third-party packages with <code>pip install name</code> in a virtual environment.</li></ul>`,
                            c: `import json
from collections import Counter
from datetime import date

with open("notes.txt", "w") as f:
    f.write("learn python")
    f.write(" then ml")
with open("notes.txt") as f:
    print(f.read())

data = {"user": "asha", "topics_done": 12}
s = json.dumps(data)
print(s, json.loads(s)["topics_done"])
print(Counter("mississippi").most_common(2))
print(date.today().year)`,
                            k: "Parse <code>raw = '{\"model\": \"knn\", \"acc\": 0.91}'</code> with json and store the accuracy in <code>acc</code>.",
                            s: `import json
raw = '{"model": "knn", "acc": 0.91}'
acc = json.loads(raw)["acc"]
print(acc)`, ch: `assert acc == 0.91`
                        }]
                },
                {
                    id: "adv", t: "Intermediate Python", d: "OOP, generators, decorators and typing — what interviews and real codebases expect.", L: [
                        {
                            id: "oop", t: "Classes & objects", m: 25, b: `<p>A class bundles data (attributes) and behaviour (methods). scikit-learn models are classes: you create one, call <code>.fit()</code>, then <code>.predict()</code>.</p><ul><li><code>__init__</code> sets up a new object; <code>self</code> is the object itself.</li><li>Inheritance: <code>class Manager(Employee):</code> reuses and extends.</li><li><code>super().__init__(...)</code> calls the parent setup.</li></ul>`,
                            c: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary
    def raise_pay(self, pct):
        self.salary *= 1 + pct / 100
    def __repr__(self):
        return f"Employee({self.name}, {self.salary:.0f})"

class Manager(Employee):
    def __init__(self, name, salary, team):
        super().__init__(name, salary)
        self.team = team

m = Manager("Meera", 90000, ["Ravi", "Jo"])
m.raise_pay(10)
print(m, len(m.team))`,
                            k: "Build a tiny scikit-style class <code>MeanModel</code> with <code>fit(y)</code> storing the mean of list y in <code>self.mean_</code>, and <code>predict(n)</code> returning a list of n copies of that mean.",
                            s: `class MeanModel:
    def fit(self, y):
        self.mean_ = sum(y) / len(y)
        return self
    def predict(self, n):
        return [self.mean_] * n
print(MeanModel().fit([2, 4, 6]).predict(2))`, ch: `m = MeanModel(); m.fit([2, 4, 6])
assert m.mean_ == 4 and m.predict(3) == [4, 4, 4]`},
                        {
                            id: "dunder", t: "Magic methods & dataclasses", m: 15, b: `<p>Dunder ("double underscore") methods let your objects work with Python syntax: <code>__len__</code>, <code>__add__</code>, <code>__eq__</code>, <code>__getitem__</code>. <code>@dataclass</code> writes <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> for you.</p>`,
                            c: `from dataclasses import dataclass

@dataclass
class Vector:
    x: float
    y: float
    def __add__(self, o):
        return Vector(self.x + o.x, self.y + o.y)
    def __abs__(self):
        return (self.x**2 + self.y**2) ** 0.5

v = Vector(3, 4) + Vector(1, 1)
print(v, abs(Vector(3, 4)), v == Vector(4, 5))`,
                            k: "Add a <code>__mul__</code> to a <code>Vector</code> dataclass so <code>Vector(1, 2) * 3 == Vector(3, 6)</code>.",
                            s: `from dataclasses import dataclass
@dataclass
class Vector:
    x: float
    y: float
    def __mul__(self, k):
        return Vector(self.x * k, self.y * k)
print(Vector(1, 2) * 3)`, ch: `assert Vector(1, 2) * 3 == Vector(3, 6)`
                        },
                        {
                            id: "gen", t: "Iterators & generators", m: 20, b: `<p>A generator yields values one at a time with <code>yield</code>, so it can stream huge data (like training batches) without loading it all into memory.</p><ul><li><code>next(gen)</code> pulls the next value.</li><li>Deep-learning data loaders are generators under the hood.</li></ul>`,
                            c: `def batches(data, size):
    for i in range(0, len(data), size):
        yield data[i:i + size]

for b in batches(list(range(10)), 4):
    print(b)

def countdown(n):
    while n > 0:
        yield n
        n -= 1
g = countdown(3)
print(next(g), next(g), list(g))`,
                            k: "Write a generator <code>evens(n)</code> that yields even numbers from 0 up to (not including) n.",
                            s: `def evens(n):
    for i in range(0, n, 2):
        yield i
print(list(evens(10)))`, ch: `assert list(evens(10)) == [0, 2, 4, 6, 8]`
                        },
                        {
                            id: "deco", t: "Lambdas & decorators", m: 20, b: `<p>A <b>lambda</b> is a tiny unnamed function: <code>lambda x: x * 2</code>. Use with <code>sorted(key=...)</code>, <code>map</code>, <code>filter</code>.</p><p>A <b>decorator</b> wraps a function to add behaviour — timing, logging, caching, auth. FastAPI routes (<code>@app.get</code>) are decorators.</p>`,
                            c: `import time
from functools import wraps

def timer(fn):
    @wraps(fn)
    def wrapper(*a, **kw):
        t = time.perf_counter()
        out = fn(*a, **kw)
        print(f"{fn.__name__} took {time.perf_counter() - t:.5f}s")
        return out
    return wrapper

@timer
def slow_sum(n):
    return sum(range(n))
print(slow_sum(1_000_000))

people = [("asha", 29), ("ravi", 35), ("jo", 22)]
print(sorted(people, key=lambda p: p[1]))`,
                            k: "Write a decorator <code>shout</code> that upper-cases whatever string the wrapped function returns. Apply it to <code>def greet(n): return \"hi \" + n</code>.",
                            s: `def shout(fn):
    def w(*a, **k):
        return fn(*a, **k).upper()
    return w

@shout
def greet(n):
    return "hi " + n
print(greet("asha"))`, ch: `assert greet("asha") == "HI ASHA"`
                        },
                        {
                            id: "typing", t: "Type hints & clean code", m: 15, b: `<p>Type hints document intent and let tools catch bugs: <code>def predict(x: list[float]) -> float:</code>. They don't change runtime behaviour.</p><ul><li>Follow PEP 8: 4-space indents, snake_case, lines under ~88 chars.</li><li>Use <code>black</code> to format, <code>ruff</code> to lint, <code>mypy</code> to type-check, <code>pytest</code> to test.</li><li>Every production ML repo uses these — learn them early.</li></ul>`,
                            c: `from typing import Optional

def accuracy(y_true: list[int], y_pred: list[int]) -> float:
    correct = sum(t == p for t, p in zip(y_true, y_pred))
    return correct / len(y_true)

def find(users: dict[str, int], name: str) -> Optional[int]:
    return users.get(name)

print(accuracy([1, 0, 1, 1], [1, 0, 0, 1]))
print(find({"asha": 1}, "ravi"))`,
                            k: "Write a typed function <code>mean(xs: list[float]) -> float</code> that returns 0.0 for an empty list.",
                            s: `def mean(xs: list[float]) -> float:
    return sum(xs) / len(xs) if xs else 0.0`, ch: `assert mean([]) == 0.0 and mean([1.0, 2.0, 6.0]) == 3.0`
                        }]
                },
                {
                    id: "pro", t: "Advanced Python", d: "Context managers, functools, collections, descriptors, async, testing and performance — senior-level Python.", L: [
                        {
                            id: "ctx", t: "Context managers", m: 20, b: `<p>A <b>context manager</b> sets something up and guarantees cleanup, even if an error happens: <code>with open(...) as f:</code> always closes the file.</p><ul><li>Class form: <code>__enter__</code> returns the resource, <code>__exit__(exc_type, exc, tb)</code> cleans up. Return <code>True</code> from <code>__exit__</code> to swallow the exception.</li><li>Function form: <code>@contextlib.contextmanager</code> + <code>yield</code> — code before <code>yield</code> is setup, code after it is teardown (put it in <code>finally</code>).</li><li>Handy built-ins: <code>contextlib.suppress</code>, <code>ExitStack</code>, <code>redirect_stdout</code>.</li></ul><div class="tip">Real uses: database transactions, locks, temporary settings, timing a training loop.</div>`,
                            c: `import time
from contextlib import contextmanager, suppress

class Timer:
    def __enter__(self):
        self.start = time.perf_counter()
        return self
    def __exit__(self, exc_type, exc, tb):
        self.ms = (time.perf_counter() - self.start) * 1000
        print(f"took {self.ms:.2f} ms")
        return False  # don't hide errors

with Timer():
    total = sum(i * i for i in range(100_000))

@contextmanager
def tag(name):
    print(f"<{name}>")
    try:
        yield
    finally:
        print(f"</{name}>")

with tag("div"):
    print("hello")

with suppress(ZeroDivisionError):
    1 / 0
print("still running")`,
                            k: "Write a context manager <code>temp_value(d, key, value)</code> using <code>@contextmanager</code>. Inside the <code>with</code> block <code>d[key]</code> is <code>value</code>; afterwards the old value is restored — even if an error was raised. Assume the key already exists.",
                            s: `from contextlib import contextmanager

@contextmanager
def temp_value(d, key, value):
    old = d[key]
    d[key] = value
    try:
        yield d
    finally:
        d[key] = old`, ch: `cfg = {"lr": 0.1}
with temp_value(cfg, "lr", 0.01):
    assert cfg["lr"] == 0.01, "the value should change inside the block"
assert cfg["lr"] == 0.1, "the old value should be restored after the block"
try:
    with temp_value(cfg, "lr", 5):
        raise ValueError
except ValueError:
    pass
assert cfg["lr"] == 0.1, "restore the value even when an error happens (use try/finally)"`
                        },
                        {
                            id: "ftools", t: "Closures & functools", m: 20, b: `<p>A <b>closure</b> is an inner function that remembers variables from the function that created it. Use <code>nonlocal</code> to change them.</p><ul><li><code>functools.lru_cache</code> / <code>cache</code>: memoize expensive pure functions.</li><li><code>functools.partial</code>: pre-fill some arguments.</li><li><code>functools.wraps</code>: keep the wrapped function's name and docstring in decorators.</li><li><b>Decorator factories</b>: a function that takes arguments and returns a decorator — <code>@retry(times=3)</code>.</li><li><code>functools.reduce</code>: fold a list into one value.</li></ul>`,
                            c: `from functools import lru_cache, partial, wraps, reduce

def make_counter():
    count = 0
    def inc():
        nonlocal count
        count += 1
        return count
    return inc

c = make_counter()
c(); c()
print("counter:", c())

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
print("fib(80):", fib(80), fib.cache_info())

def power(base, exp):
    return base ** exp
square = partial(power, exp=2)
print("square(9):", square(9))

def repeat(times):              # decorator factory
    def deco(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            return [fn(*args, **kwargs) for _ in range(times)]
        return wrapper
    return deco

@repeat(3)
def roll():
    return "🎲"
print(roll(), roll.__name__)
print(reduce(lambda a, b: a * b, [1, 2, 3, 4, 5]))`,
                            k: "Write a decorator factory <code>retry(times)</code>. When the wrapped function raises an exception it is called again, up to <code>times</code> attempts in total; if every attempt fails, re-raise the last error. Use <code>@wraps</code>.",
                            s: `from functools import wraps

def retry(times):
    def deco(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            for attempt in range(times):
                try:
                    return fn(*args, **kwargs)
                except Exception:
                    if attempt == times - 1:
                        raise
        return wrapper
    return deco`, ch: `calls = {"n": 0}
@retry(3)
def flaky():
    calls["n"] += 1
    if calls["n"] < 3:
        raise ConnectionError("try again")
    return "ok"
assert flaky() == "ok" and calls["n"] == 3, "should succeed on the 3rd attempt"
assert flaky.__name__ == "flaky", "use @wraps to keep the function name"
@retry(2)
def broken():
    raise KeyError("x")
try:
    broken()
    assert False, "should re-raise the error after the last attempt"
except KeyError:
    pass`
                        },
                        {
                            id: "coll", t: "collections & itertools", m: 20, b: `<p>The standard library has power tools that replace pages of loops:</p><ul><li><code>Counter</code> — count things, <code>.most_common(n)</code>.</li><li><code>defaultdict(list)</code> — group items without checking if a key exists.</li><li><code>deque</code> — fast append/pop at both ends; <code>maxlen</code> makes a sliding window.</li><li><code>namedtuple</code> — lightweight, readable records.</li><li><code>itertools</code>: <code>chain</code>, <code>islice</code>, <code>groupby</code> (sort first!), <code>product</code>, <code>combinations</code>, <code>accumulate</code>.</li></ul>`,
                            c: `from collections import Counter, defaultdict, deque, namedtuple
from itertools import chain, groupby, combinations, accumulate, islice, count

words = "the cat and the hat and the bat".split()
print(Counter(words).most_common(2))

by_letter = defaultdict(list)
for w in words:
    by_letter[w[0]].append(w)
print(dict(by_letter))

window = deque(maxlen=3)
for x in [1, 2, 3, 4, 5]:
    window.append(x)
print("last 3:", list(window))

Point = namedtuple("Point", "x y")
p = Point(3, 4)
print(p, p.x, p._asdict())

print(list(chain([1, 2], [3], [4, 5])))
print(list(combinations("ABC", 2)))
print(list(accumulate([1, 2, 3, 4])))      # running total
print(list(islice(count(10, 5), 4)))       # infinite iterator, take 4
data = sorted(["apple", "avocado", "banana", "blueberry", "cherry"])
for k, grp in groupby(data, key=lambda s: s[0]):
    print(k, list(grp))`,
                            k: "Write <code>top_words(text, n)</code> that returns the <code>n</code> most common lowercase words as a list of <code>(word, count)</code> tuples, ignoring the punctuation <code>. , ! ?</code>",
                            s: `from collections import Counter

def top_words(text, n):
    for ch in ".,!?":
        text = text.replace(ch, " ")
    return Counter(text.lower().split()).most_common(n)`, ch: `r = top_words("The cat! The hat. the BAT, a cat?", 2)
assert r == [("the", 3), ("cat", 2)], f"got {r}"`
                        },
                        {
                            id: "props", t: "Properties, descriptors & __slots__", m: 20, b: `<p>Control attribute access without changing how callers use your class.</p><ul><li><code>@property</code> turns a method into a computed attribute; add <code>@x.setter</code> to validate on assignment.</li><li>A <b>descriptor</b> is a class with <code>__get__</code>/<code>__set__</code> — reusable validation for many attributes. This is how <code>property</code>, Django model fields and SQLAlchemy columns work. <code>__set_name__</code> tells it its attribute name.</li><li><code>__slots__</code> fixes the allowed attributes: less memory per object, and typos raise errors.</li></ul>`,
                            c: `class Positive:
    """Descriptor: a reusable 'must be > 0' rule."""
    def __set_name__(self, owner, name):
        self.name = "_" + name
    def __get__(self, obj, objtype=None):
        return getattr(obj, self.name)
    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError(f"{self.name[1:]} must be > 0, got {value}")
        setattr(obj, self.name, value)

class Product:
    price = Positive()
    qty = Positive()
    def __init__(self, name, price, qty):
        self.name, self.price, self.qty = name, price, qty
    @property
    def total(self):
        return self.price * self.qty

p = Product("GPU", 1500, 2)
print(p.total)
try:
    p.qty = -1
except ValueError as e:
    print("blocked:", e)

class Pixel:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

px = Pixel(1, 2)
try:
    px.z = 3
except AttributeError as e:
    print("slots:", e)`,
                            k: "Write a class <code>Temperature(celsius)</code>. Make <code>celsius</code> a property whose setter raises <code>ValueError</code> below <code>-273.15</code>, and add a <code>fahrenheit</code> property (<code>c * 9 / 5 + 32</code>) with a setter that converts back to celsius.",
                            s: `class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._c

    @celsius.setter
    def celsius(self, v):
        if v < -273.15:
            raise ValueError("below absolute zero")
        self._c = v

    @property
    def fahrenheit(self):
        return self._c * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, f):
        self.celsius = (f - 32) * 5 / 9`, ch: `t = Temperature(100)
assert t.fahrenheit == 212, "100°C should be 212°F"
t.fahrenheit = 32
assert abs(t.celsius) < 1e-9, "setting 32°F should make celsius 0"
try:
    Temperature(-300)
    assert False, "Temperature(-300) should raise ValueError"
except ValueError:
    pass
try:
    t.celsius = -500
    assert False, "setting celsius below -273.15 should raise ValueError"
except ValueError:
    pass`
                        },
                        {
                            id: "meta", t: "ABCs, protocols & metaclasses", m: 20, b: `<p>Ways to define contracts and customize how classes are built:</p><ul><li><code>abc.ABC</code> + <code>@abstractmethod</code>: a base class that can't be instantiated until subclasses implement the methods.</li><li><code>typing.Protocol</code>: <b>structural</b> typing — any object with the right methods fits, no inheritance needed (duck typing that type checkers understand).</li><li><code>__init_subclass__</code>: runs whenever a subclass is defined — perfect for plugin registries.</li><li><b>Metaclasses</b> (<code>class M(type)</code>) customize class creation itself. Powerful but rarely needed — reach for <code>__init_subclass__</code> or class decorators first.</li></ul>`,
                            c: `from abc import ABC, abstractmethod
from typing import Protocol

class Model(ABC):
    @abstractmethod
    def predict(self, x): ...
    def predict_many(self, xs):
        return [self.predict(x) for x in xs]

class Doubler(Model):
    def predict(self, x):
        return 2 * x

print(Doubler().predict_many([1, 2, 3]))
try:
    Model()
except TypeError as e:
    print("ABC:", e)

class Speaker(Protocol):
    def speak(self) -> str: ...

class Duck:                 # no inheritance needed
    def speak(self):
        return "quack"

def announce(s: Speaker):
    print(s.speak())
announce(Duck())

class Plugin:
    registry = {}
    def __init_subclass__(cls, name=None, **kw):
        super().__init_subclass__(**kw)
        Plugin.registry[name or cls.__name__.lower()] = cls

class CsvLoader(Plugin, name="csv"): pass
class JsonLoader(Plugin): pass
print(Plugin.registry)

class Upper(type):          # metaclass: upper-case every attribute name
    def __new__(mcs, name, bases, ns):
        ns = {k if k.startswith("__") else k.upper(): v for k, v in ns.items()}
        return super().__new__(mcs, name, bases, ns)

class Config(metaclass=Upper):
    debug = True
print(Config.DEBUG)`,
                            k: "Create an abstract class <code>Shape</code> with an abstract method <code>area()</code>, and subclasses <code>Square(side)</code> and <code>Circle(r)</code> (use <code>math.pi</code>). Use <code>__init_subclass__</code> so every subclass is added to the list <code>Shape.kinds</code>.",
                            s: `import math
from abc import ABC, abstractmethod

class Shape(ABC):
    kinds = []
    def __init_subclass__(cls, **kw):
        super().__init_subclass__(**kw)
        Shape.kinds.append(cls)
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2`, ch: `import math
assert Square(3).area() == 9, "Square(3).area() should be 9"
assert abs(Circle(1).area() - math.pi) < 1e-9, "Circle(1).area() should be pi"
assert Square in Shape.kinds and Circle in Shape.kinds, "register subclasses in Shape.kinds via __init_subclass__"
try:
    Shape()
    assert False, "Shape should be abstract (inherit ABC, use @abstractmethod)"
except TypeError:
    pass`
                        },
                        {
                            id: "match", t: "Structural pattern matching", m: 15, b: `<p><code>match</code>/<code>case</code> (Python 3.10+) matches the <b>shape</b> of data, not just values — great for parsing commands, JSON from APIs and LLM tool calls.</p><ul><li>Literals and alternatives: <code>case 200 | 201:</code></li><li>Sequences: <code>case [x, y]:</code>, <code>case [first, *rest]:</code></li><li>Mappings: <code>case {"tool": name, "args": args}:</code> (extra keys are allowed)</li><li>Classes: <code>case Point(x=0, y=y):</code></li><li>Guards: <code>case n if n &lt; 0:</code>, and the catch-all <code>case _:</code></li></ul>`,
                            c: `from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

def describe(obj):
    match obj:
        case 0 | 0.0:
            return "zero"
        case int(n) if n < 0:
            return "negative int"
        case [x, y]:
            return f"pair {x},{y}"
        case [first, *rest]:
            return f"list starting {first} (+{len(rest)} more)"
        case {"tool": name, "args": args}:
            return f"call {name} with {args}"
        case Point(x=0, y=y):
            return f"on the y-axis at {y}"
        case str() as s:
            return f"text of length {len(s)}"
        case _:
            return "something else"

for v in [0, -5, [1, 2], [1, 2, 3, 4], {"tool": "search", "args": {"q": "python"}}, Point(0, 7), "hello", 3.5]:
    print(repr(v), "->", describe(v))`,
                            k: "Write <code>handle(cmd)</code> for a tiny text game using <code>match</code> on <code>cmd.split()</code>: <code>\"go north\"</code> → <code>\"moving north\"</code>, <code>\"take lamp key\"</code> → <code>\"took 2 items\"</code> (any number of items, at least one), <code>\"quit\"</code> → <code>\"bye\"</code>, anything else → <code>\"unknown\"</code>.",
                            s: `def handle(cmd):
    match cmd.split():
        case ["go", direction]:
            return f"moving {direction}"
        case ["take", *items] if items:
            return f"took {len(items)} items"
        case ["quit"]:
            return "bye"
        case _:
            return "unknown"`, ch: `assert handle("go north") == "moving north"
assert handle("take lamp key") == "took 2 items"
assert handle("take sword") == "took 1 items"
assert handle("quit") == "bye"
assert handle("dance wildly") == "unknown" and handle("go") == "unknown" and handle("take") == "unknown"`
                        },
                        {
                            id: "async", t: "Async Python (asyncio)", m: 25, b: `<p><b>asyncio</b> runs many I/O-bound tasks (API calls, database queries, web requests) concurrently on one thread: while one task waits, the others run.</p><ul><li><code>async def</code> defines a coroutine; <code>await</code> pauses it until the result is ready.</li><li><code>asyncio.gather(*coros)</code> runs coroutines concurrently and returns results in order.</li><li><code>asyncio.create_task</code> starts work in the background; <code>asyncio.wait_for</code> adds a timeout; <code>asyncio.Semaphore</code> limits how many run at once.</li><li>Never call blocking code (<code>time.sleep</code>, <code>requests</code>) inside async code — use <code>await asyncio.sleep</code> and async clients like <code>httpx</code> or <code>aiohttp</code>.</li></ul><div class="tip">In a normal script, start with <code>asyncio.run(main())</code>. In this browser bench (and in Jupyter) an event loop is already running, so use <code>await main()</code> directly.</div>`,
                            c: `import asyncio, time

async def fetch(name, delay):
    await asyncio.sleep(delay)          # pretend network call
    return f"{name} done in {delay}s"

async def main():
    t = time.perf_counter()
    results = await asyncio.gather(fetch("users", 1), fetch("orders", 1), fetch("stock", 1))
    print(results)
    print(f"total: {time.perf_counter() - t:.1f}s (not 3s!)")

    sem = asyncio.Semaphore(2)          # at most 2 at a time
    async def limited(i):
        async with sem:
            await asyncio.sleep(0.5)
            return i
    t = time.perf_counter()
    print(await asyncio.gather(*(limited(i) for i in range(4))), f"{time.perf_counter() - t:.1f}s")

    try:
        await asyncio.wait_for(fetch("slow", 3), timeout=0.5)
    except asyncio.TimeoutError:
        print("slow call timed out")

await main()    # in a .py file: asyncio.run(main())`,
                            k: "Write <code>async def fetch_all(urls)</code> that fetches every URL <b>concurrently</b> by awaiting <code>fake_get(url)</code> and returns a dict <code>{url: result}</code>. The checker provides <code>fake_get</code>: an async function that takes 0.3 s per call, so 5 URLs must finish in well under 1.5 s.",
                            s: `import asyncio

async def fetch_all(urls):
    results = await asyncio.gather(*(fake_get(u) for u in urls))
    return dict(zip(urls, results))`, ch: `import asyncio, time
async def fake_get(url):
    await asyncio.sleep(0.3)
    return "page:" + url
_urls = [f"u{i}" for i in range(5)]
_t = time.perf_counter()
_r = await fetch_all(_urls)
assert _r == {u: "page:" + u for u in _urls}, "return {url: result} for every url"
assert time.perf_counter() - _t < 1.0, "too slow — run the requests concurrently with asyncio.gather"`
                        },
                        {
                            id: "conc", t: "Threads, processes & the GIL", m: 20, run: false, b: `<p>Python has three concurrency tools — pick by the kind of work:</p><ul><li><b>I/O-bound</b> (network, disk, database): <code>asyncio</code> or threads. Threads release the <b>GIL</b> (global interpreter lock) while waiting on I/O.</li><li><b>CPU-bound</b> (pure-Python number crunching): processes — <code>multiprocessing</code> / <code>ProcessPoolExecutor</code>. Each process has its own interpreter and GIL, so they use all cores.</li><li>NumPy, Pandas and PyTorch release the GIL inside their C code, so vectorize first before reaching for processes.</li><li><code>concurrent.futures</code> gives one simple API for both: <code>executor.map</code>, or <code>submit</code> + <code>as_completed</code>.</li><li>Shared state between threads needs a <code>threading.Lock</code>; <code>queue.Queue</code> is the safe way to hand work between threads.</li></ul><div class="tip">Python 3.13 added an experimental free-threaded build without the GIL. For production code today, the rules above still apply.</div>`,
                            c: `# Run locally — the browser can't start threads or processes.
import time
from concurrent.futures import ThreadPoolExecutor, ProcessPoolExecutor, as_completed

def download(i):          # I/O-bound: mostly waiting
    time.sleep(1)
    return f"file {i}"

def crunch(n):            # CPU-bound: pure Python math
    return sum(i * i for i in range(n))

if __name__ == "__main__":
    t = time.perf_counter()
    with ThreadPoolExecutor(max_workers=5) as ex:
        print(list(ex.map(download, range(5))))
    print(f"threads: {time.perf_counter() - t:.1f}s (not 5s)")

    t = time.perf_counter()
    with ProcessPoolExecutor() as ex:
        futures = [ex.submit(crunch, 5_000_000) for _ in range(4)]
        for f in as_completed(futures):
            f.result()
    print(f"processes: {time.perf_counter() - t:.1f}s across all cores")`
                        },
                        {
                            id: "tests", t: "Testing with pytest & unittest", m: 20, b: `<p>Tests prove your code works and let you refactor without fear. Every serious ML and backend team expects them.</p><ul><li><b>pytest</b> (the standard): plain functions named <code>test_*</code> using <code>assert</code>. Run <code>pytest -q</code>.</li><li><code>@pytest.fixture</code> for reusable setup, <code>@pytest.mark.parametrize</code> to run one test over many inputs, <code>pytest.raises</code> for expected errors.</li><li><code>unittest.mock</code> (<code>Mock</code>, <code>patch</code>) replaces slow or external things — APIs, databases, LLM calls — with fakes.</li><li><code>unittest</code> is built in, so the example below uses it to run in the browser.</li><li>For ML code: test data shapes, preprocessing functions, and that metrics beat a simple baseline — not exact model weights.</li></ul>`,
                            c: `import sys, unittest
from unittest.mock import Mock

def normalize(xs):
    lo, hi = min(xs), max(xs)
    if lo == hi:
        raise ValueError("all values are equal")
    return [(x - lo) / (hi - lo) for x in xs]

def packing_advice(city, weather_client):
    return "umbrella" if weather_client.get(city) == "rain" else "sunglasses"

class TestNormalize(unittest.TestCase):
    def test_range(self):
        self.assertEqual(normalize([2, 4, 6]), [0.0, 0.5, 1.0])

    def test_equal_values(self):
        with self.assertRaises(ValueError):
            normalize([3, 3])

    def test_with_mock(self):
        fake = Mock()                       # stands in for a real weather API
        fake.get.return_value = "rain"
        self.assertEqual(packing_advice("Kochi", fake), "umbrella")
        fake.get.assert_called_once_with("Kochi")

suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestNormalize)
unittest.TextTestRunner(stream=sys.stdout, verbosity=2).run(suite)

# The same test in pytest style (save as test_norm.py, run: pytest -q):
# def test_range():
#     assert normalize([2, 4, 6]) == [0.0, 0.5, 1.0]`,
                            k: "Copy this function into your answer: <code>def slugify(s): return \"-\".join(s.lower().split())</code>. Then write a <code>unittest.TestCase</code> class named <code>TestSlugify</code> with at least 2 test methods for it. The checker runs your tests and they must all pass.",
                            s: `import unittest

def slugify(s):
    return "-".join(s.lower().split())

class TestSlugify(unittest.TestCase):
    def test_basic(self):
        self.assertEqual(slugify("Hello World"), "hello-world")

    def test_extra_spaces(self):
        self.assertEqual(slugify("  Deep   Learning "), "deep-learning")`, ch: `import unittest, io
_suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestSlugify)
assert _suite.countTestCases() >= 2, "write at least 2 test methods (names must start with test_)"
_res = unittest.TextTestRunner(stream=io.StringIO()).run(_suite)
assert _res.wasSuccessful(), f"{len(_res.failures) + len(_res.errors)} of your tests failed"
assert slugify("A  B") == "a-b", "keep slugify exactly as given"`
                        },
                        {
                            id: "perf", t: "Performance & profiling", m: 20, b: `<p>Measure first, then optimize the hot spot. Typical wins, biggest first:</p><ul><li><b>A better algorithm or data structure</b>: <code>x in set</code> is O(1), <code>x in list</code> is O(n).</li><li><b>Vectorize</b> with NumPy instead of Python loops.</li><li>Use built-ins (<code>sum</code>, <code>sorted</code>, <code>"".join</code>) — they run in C.</li><li><b>Generators</b> stream data instead of holding it all in memory; <code>__slots__</code> shrinks objects.</li><li>Cache repeated work with <code>lru_cache</code>.</li></ul><p>Tools: <code>timeit</code> for small snippets, <code>python -m cProfile -s cumtime app.py</code> to find slow functions, <code>tracemalloc</code> for memory, and <code>line_profiler</code> or <code>py-spy</code> for deeper digging.</p>`,
                            c: `import sys, timeit
import numpy as np

items = list(range(10_000))
as_set = set(items)
print("list lookup:", round(timeit.timeit(lambda: 9_999 in items, number=1_000), 4), "s")
print("set lookup: ", round(timeit.timeit(lambda: 9_999 in as_set, number=1_000), 4), "s")

def loop_sum_sq(xs):
    total = 0
    for x in xs:
        total += x * x
    return total

arr = np.arange(100_000)
print("python loop:", round(timeit.timeit(lambda: loop_sum_sq(range(100_000)), number=5), 4), "s")
print("numpy:      ", round(timeit.timeit(lambda: int((arr * arr).sum()), number=5), 4), "s")

squares_list = [x * x for x in range(100_000)]
squares_gen = (x * x for x in range(100_000))
print("list bytes:", sys.getsizeof(squares_list), "| generator bytes:", sys.getsizeof(squares_gen))`,
                            k: "This version is O(n²): <code>def find_dupes(xs): return sorted({x for x in xs if xs.count(x) &gt; 1})</code>. Rewrite <code>find_dupes(xs)</code> to run in O(n) using a set (no <code>xs.count</code> or <code>x in xs</code>), returning the sorted list of values that appear more than once.",
                            s: `def find_dupes(xs):
    seen, dupes = set(), set()
    for x in xs:
        if x in seen:
            dupes.add(x)
        seen.add(x)
    return sorted(dupes)`, ch: `class _Strict(list):
    def count(self, x):
        raise AssertionError("avoid list.count inside a loop — it makes this O(n²); use a set")
    def __contains__(self, x):
        raise AssertionError("avoid 'x in list' inside a loop — use a set for O(1) lookups")
    def index(self, *a):
        raise AssertionError("avoid list.index here — use a set")
assert find_dupes(_Strict([3, 1, 3, 2, 1, 5])) == [1, 3], "find_dupes([3, 1, 3, 2, 1, 5]) should be [1, 3]"
assert find_dupes(_Strict([])) == [], "an empty list has no duplicates"
assert find_dupes(_Strict(range(10_000))) == [], "no duplicates expected here"`
                        }]
                },
                {
                    id: "data", t: "Data with NumPy & Pandas", d: "The tools every ML engineer uses daily to load, clean and explore data.", L: [
                        {
                            id: "numpy", t: "NumPy arrays", m: 25, b: `<p>NumPy gives fast n-dimensional arrays. Operations apply to every element at once (<b>vectorization</b>) — no loops, 50–100× faster.</p><ul><li><code>np.array, np.zeros, np.arange, np.linspace, np.random</code></li><li><code>.shape</code>, <code>.reshape()</code>, <code>.T</code></li><li>Boolean masks: <code>a[a > 5]</code></li><li>Aggregations with axis: <code>a.mean(axis=0)</code> = per column.</li><li><b>Broadcasting</b>: shapes stretch to match, e.g. matrix − row vector.</li></ul>`,
                            c: `import numpy as np
a = np.arange(12).reshape(3, 4)
print(a, a.shape)
print("col means:", a.mean(axis=0))
print("> 6:", a[a > 6])
print(a * 10 - a.mean(axis=0))   # broadcasting
rng = np.random.default_rng(0)
print(rng.normal(0, 1, 5).round(2))`,
                            k: "Standardize <code>x = np.array([10, 20, 30, 40, 50])</code> into <code>z</code> (subtract mean, divide by std). Its mean should be ≈0 and std ≈1.",
                            s: `import numpy as np
x = np.array([10, 20, 30, 40, 50])
z = (x - x.mean()) / x.std()
print(z)`, ch: `import numpy as np
assert abs(z.mean()) < 1e-9 and abs(z.std() - 1) < 1e-9`},
                        {
                            id: "pandas", t: "Pandas DataFrames", m: 30, b: `<p>A DataFrame is a table: rows, named columns, each column a Series. It's how you'll handle almost every dataset.</p><ul><li>Load: <code>pd.read_csv("file.csv")</code></li><li>Inspect: <code>.head() .info() .describe() .shape</code></li><li>Select: <code>df["col"]</code>, <code>df[["a","b"]]</code>, <code>df.loc[rows, cols]</code>, <code>df.iloc[0:5]</code></li><li>Filter: <code>df[df.age > 30]</code></li><li>New column: <code>df["bmi"] = df.w / df.h**2</code></li></ul>`,
                            c: `import pandas as pd
df = pd.DataFrame({
    "name": ["Asha", "Ravi", "Meera", "Jo", "Kiran"],
    "dept": ["Dev", "Dev", "HR", "HR", "Dev"],
    "years": [7, 3, 10, 1, 5],
    "salary": [18.5, 9.0, 15.0, 4.5, 12.0],
})
print(df.head())
print(df.describe())
print(df[df.years >= 5][["name", "salary"]])
df["per_year"] = (df.salary / df.years).round(2)
print(df.sort_values("per_year", ascending=False).head(2))`,
                            k: "Using the same <code>df</code>, put the names of Dev employees earning more than 10 into a Python list <code>names</code>.",
                            s: `import pandas as pd
df = pd.DataFrame({"name":["Asha","Ravi","Meera","Jo","Kiran"],"dept":["Dev","Dev","HR","HR","Dev"],"years":[7,3,10,1,5],"salary":[18.5,9.0,15.0,4.5,12.0]})
names = df[(df.dept == "Dev") & (df.salary > 10)]["name"].tolist()
print(names)`, ch: `assert sorted(names) == ["Asha", "Kiran"]`
                        },
                        {
                            id: "clean", t: "Data cleaning", m: 25, b: `<p>Real data is messy; 60–80% of ML work is cleaning it.</p><ul><li>Missing: <code>.isna().sum()</code>, <code>.fillna(value)</code>, <code>.dropna()</code></li><li>Duplicates: <code>.drop_duplicates()</code></li><li>Types: <code>.astype(float)</code>, <code>pd.to_datetime()</code></li><li>Text: <code>df.col.str.strip().str.lower()</code></li><li>Outliers: clip with quantiles or the IQR rule.</li></ul>`,
                            c: `import pandas as pd
import numpy as np
df = pd.DataFrame({
    "city": [" Kochi", "kochi", "Delhi ", None, "Delhi"],
    "price": ["100", "120", None, "90", "95"],
})
print(df.isna().sum())
df["city"] = df.city.str.strip().str.title()
df["price"] = pd.to_numeric(df.price)
df["price"] = df.price.fillna(df.price.median())
df = df.dropna(subset=["city"])
print(df)`,
                            k: "Clean <code>s = pd.Series([\" 5\", \"7 \", None, \"x\", \"10\"])</code> into <code>nums</code>: numeric, invalid → NaN (use <code>errors=\"coerce\"</code>), then fill NaN with 0.",
                            s: `import pandas as pd
s = pd.Series([" 5", "7 ", None, "x", "10"])
nums = pd.to_numeric(s.str.strip(), errors="coerce").fillna(0)
print(nums)`, ch: `assert nums.tolist() == [5.0, 7.0, 0.0, 0.0, 10.0]`
                        },
                        {
                            id: "group", t: "GroupBy, merge & pivot", m: 25, b: `<p>Split-apply-combine answers most business questions: "average salary per department", "sales per month".</p><ul><li><code>df.groupby("dept").salary.mean()</code></li><li><code>.agg(["mean","max","count"])</code></li><li><code>pd.merge(a, b, on="id", how="left")</code> — SQL-style joins</li><li><code>df.pivot_table(index=, columns=, values=, aggfunc=)</code></li></ul>`,
                            c: `import pandas as pd
sales = pd.DataFrame({
    "month": ["Jan","Jan","Feb","Feb","Feb","Mar"],
    "rep": [1, 2, 1, 2, 2, 1],
    "amount": [200, 150, 300, 120, 80, 260],
})
reps = pd.DataFrame({"rep": [1, 2], "name": ["Asha", "Ravi"]})
m = sales.merge(reps, on="rep")
print(m.groupby("name").amount.agg(["sum", "mean", "count"]))
print(m.pivot_table(index="name", columns="month", values="amount", aggfunc="sum", fill_value=0))`,
                            k: "Using <code>sales</code> above, make <code>best</code> = the month (string) with the highest total amount.",
                            s: `import pandas as pd
sales = pd.DataFrame({"month":["Jan","Jan","Feb","Feb","Feb","Mar"],"rep":[1,2,1,2,2,1],"amount":[200,150,300,120,80,260]})
best = sales.groupby("month").amount.sum().idxmax()
print(best)`, ch: `assert best == "Feb"`
                        },
                        {
                            id: "viz", t: "Visualization (Matplotlib)", m: 20, b: `<p>Plot before you model: distributions, relationships and outliers jump out of a chart. Matplotlib is the base; Seaborn and Plotly build on it.</p><ul><li>Line: trends. Histogram: distributions. Scatter: relationships. Bar: comparisons.</li><li>Always label axes and add a title.</li></ul><div class="tip">Charts made here appear in the output panel.</div>`,
                            c: `import numpy as np
import matplotlib.pyplot as plt
rng = np.random.default_rng(1)
x = rng.uniform(0, 10, 80)
y = 3 * x + 5 + rng.normal(0, 3, 80)

fig, ax = plt.subplots(1, 2, figsize=(9, 3.5))
ax[0].scatter(x, y, s=14, color="#00a862")
ax[0].set(title="Experience vs salary", xlabel="years", ylabel="lakh")
ax[1].hist(y, bins=15, color="#0b0b10")
ax[1].set(title="Salary distribution")
plt.tight_layout()
plt.show()`,
                            k: "Plot <code>y = x²</code> for x from −5 to 5 as a line chart with a title. (Free practice — Check just runs it.)",
                            s: `import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(-5, 5, 100)
plt.plot(x, x**2)
plt.title("y = x squared")
plt.show()`, ch: `print("Chart drawn — nice!")`
                        },
                        {
                            id: "eda", t: "Exploratory data analysis", m: 30, b: `<p>EDA is the checklist you run on every new dataset:</p><ul><li>Shape, types, missing values, duplicates</li><li>Target distribution (is it imbalanced?)</li><li>Summary stats & outliers per feature</li><li>Correlations: <code>df.corr()</code></li><li>Relationship of each feature to the target</li></ul><p>Write down findings — they decide your cleaning and feature choices.</p>`,
                            c: `from sklearn.datasets import load_iris
iris = load_iris(as_frame=True)
df = iris.frame
print(df.shape)
print(df.isna().sum().sum(), "missing")
print(df.target.value_counts())
print(df.groupby("target").mean().round(2))
print(df.corr()["target"].sort_values().round(2))`,
                            k: "Store in <code>top</code> the name of the iris feature most correlated (absolute value) with <code>target</code>.",
                            s: `from sklearn.datasets import load_iris
df = load_iris(as_frame=True).frame
top = df.corr()["target"].drop("target").abs().idxmax()
print(top)`, ch: `assert top == "petal width (cm)"`
                        }]
                },
                {
                    id: "math", t: "Math for ML", d: "Just enough linear algebra, statistics and calculus — taught with code.", L: [
                        {
                            id: "linalg", t: "Vectors & matrices", m: 25, b: `<p>Every dataset is a matrix <b>X</b> (rows = samples, columns = features). A model's weights are a vector <b>w</b>. A prediction is a dot product: <code>X @ w</code>.</p><ul><li>Dot product measures alignment; it powers similarity search and neural nets.</li><li>Matrix multiply: (n×k) @ (k×m) → (n×m)</li><li>Norm <code>np.linalg.norm(v)</code> = length.</li></ul>`,
                            c: `import numpy as np
X = np.array([[1, 2], [3, 4], [5, 6]])   # 3 samples, 2 features
w = np.array([0.5, -1.0])
print("predictions:", X @ w)
print("X^T X =", X.T @ X)
a, b = np.array([1, 2, 3]), np.array([2, 4, 6])
cos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
print("cosine similarity:", cos)`,
                            k: "Write <code>cosine(a, b)</code> using NumPy. Orthogonal vectors <code>[1,0]</code> and <code>[0,1]</code> should give 0.",
                            s: `import numpy as np
def cosine(a, b):
    a, b = np.asarray(a), np.asarray(b)
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))`, ch: `assert abs(cosine([1,0],[0,1])) < 1e-9 and abs(cosine([1,1],[2,2]) - 1) < 1e-9`
                        },
                        {
                            id: "stats", t: "Statistics & probability", m: 25, b: `<p>ML is applied statistics.</p><ul><li>Center: mean, median. Spread: variance, std, IQR.</li><li>Normal distribution: ~68% within 1 std, ~95% within 2.</li><li>Correlation ≠ causation.</li><li>Bayes' rule: P(A|B) = P(B|A)·P(A) / P(B) — the basis of Naive Bayes.</li><li>Sampling & the law of large numbers: more data → stabler estimates.</li></ul>`,
                            c: `import numpy as np
rng = np.random.default_rng(42)
x = rng.normal(50, 10, 10_000)
print("mean", x.mean().round(2), "std", x.std().round(2))
print("within 1 std:", np.mean(np.abs(x - 50) < 10).round(3))

# Bayes: disease 1%, test 95% sensitive, 5% false positive
p_d, sens, fp = 0.01, 0.95, 0.05
p_pos = sens * p_d + fp * (1 - p_d)
print("P(disease | positive) =", round(sens * p_d / p_pos, 3))`,
                            k: "Simulate 100,000 fair coin flips with NumPy and store the fraction of heads in <code>frac</code> (should be ≈0.5).",
                            s: `import numpy as np
flips = np.random.default_rng(0).integers(0, 2, 100_000)
frac = flips.mean()
print(frac)`, ch: `assert 0.49 < frac < 0.51`
                        },
                        {
                            id: "calc", t: "Derivatives & gradient descent", m: 30, b: `<p>Training a model = minimizing a loss. The <b>gradient</b> (slope) says which way is uphill, so we step the other way:</p><p><code>w = w − learning_rate × gradient</code></p><ul><li>Too big a learning rate → overshoots and diverges. Too small → slow.</li><li>Neural networks do exactly this, with millions of weights, using backpropagation (the chain rule).</li></ul>`,
                            c: `# minimize f(w) = (w - 3)^2 ; derivative f'(w) = 2(w - 3)
w, lr = 0.0, 0.1
for step in range(25):
    grad = 2 * (w - 3)
    w -= lr * grad
    if step % 5 == 0:
        print(f"step {step:2d}  w={w:.4f}  loss={(w-3)**2:.5f}")
print("final w:", round(w, 4))`,
                            k: "Use gradient descent to fit <code>y = w·x</code> to <code>x=[1,2,3,4]</code>, <code>y=[2,4,6,8]</code> (MSE loss). Store the learned weight in <code>w</code> (≈2).",
                            s: `import numpy as np
x = np.array([1,2,3,4.]); y = np.array([2,4,6,8.])
w = 0.0
for _ in range(200):
    grad = -2 * np.mean(x * (y - w * x))
    w -= 0.05 * grad
print(w)`, ch: `assert abs(w - 2) < 0.01`
                        }]
                },
                {
                    id: "ml", t: "Machine Learning", d: "Supervised & unsupervised learning with scikit-learn, end to end.", L: [
                        {
                            id: "mlintro", t: "How ML works", m: 20, b: `<p>Machine learning finds patterns in data instead of you writing rules.</p><ul><li><b>Supervised</b>: labelled data → predict a number (<i>regression</i>) or a category (<i>classification</i>).</li><li><b>Unsupervised</b>: no labels → find groups or structure (clustering, PCA).</li><li><b>Reinforcement</b>: an agent learns by reward.</li></ul><h3>The workflow</h3><ul><li>Define the problem & metric → get data → EDA & cleaning → features → <b>train/test split</b> → train → evaluate → tune → deploy → monitor.</li></ul><div class="tip">Never evaluate on data the model trained on — it's like grading an exam with the answer key in hand.</div>`,
                            c: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
model = DecisionTreeClassifier(random_state=0).fit(X_tr, y_tr)
print("train acc:", model.score(X_tr, y_tr))
print("test  acc:", round(model.score(X_te, y_te), 3))`,
                            k: "Split iris with <code>test_size=0.3, random_state=1</code> and store the number of test rows in <code>n_test</code>.",
                            s: `from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=1)
n_test = len(X_te)
print(n_test)`, ch: `assert n_test == 45`
                        },
                        {
                            id: "linreg", t: "Linear regression", m: 30, b: `<p>Predicts a number as a weighted sum: ŷ = w₁x₁ + … + b. It's fast, interpretable and a baseline for every regression problem.</p><ul><li>Metrics: MAE, RMSE (same units as target), R² (share of variance explained, 1.0 = perfect).</li><li>Regularized versions: <code>Ridge</code> (L2), <code>Lasso</code> (L1, can zero-out features).</li></ul>`,
                            c: `import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
rng = np.random.default_rng(0)
years = rng.uniform(0, 15, (100, 1))
salary = 4 + 1.8 * years[:, 0] + rng.normal(0, 2, 100)

model = LinearRegression().fit(years, salary)
print("slope", model.coef_.round(2), "intercept", round(model.intercept_, 2))
pred = model.predict(years)
print("MAE", round(mean_absolute_error(salary, pred), 2), "R2", round(r2_score(salary, pred), 3))
print("7 years ->", model.predict([[7]]).round(1), "lakh")`,
                            k: "Fit LinearRegression on the diabetes dataset (<code>load_diabetes</code>) with a 80/20 split (<code>random_state=0</code>) and store test R² in <code>r2</code>.",
                            s: `from sklearn.datasets import load_diabetes
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
X, y = load_diabetes(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, test_size=0.2, random_state=0)
r2 = LinearRegression().fit(Xtr, ytr).score(Xte, yte)
print(round(r2, 3))`, ch: `assert 0.25 < r2 < 0.5`
                        },
                        {
                            id: "logreg", t: "Logistic regression & classification", m: 30, b: `<p>Despite the name, logistic regression <b>classifies</b>. It squashes a weighted sum through the sigmoid to get a probability between 0 and 1.</p><ul><li><code>predict_proba</code> gives probabilities; threshold defaults to 0.5.</li><li>Scale features first (<code>StandardScaler</code>) for linear models.</li></ul>`,
                            c: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

X, y = load_breast_cancer(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0, stratify=y)
clf = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(Xtr, ytr)
print("accuracy:", round(clf.score(Xte, yte), 3))
print("first 3 probabilities:", clf.predict_proba(Xte[:3]).round(3))`,
                            k: "Train the same pipeline and store test accuracy in <code>acc</code>. Aim for above 0.95.",
                            s: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
X, y = load_breast_cancer(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0, stratify=y)
acc = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000)).fit(Xtr, ytr).score(Xte, yte)`, ch: `assert acc > 0.95`
                        },
                        {
                            id: "knn", t: "K-Nearest Neighbours", m: 20, b: `<p>KNN classifies a point by a vote of its k closest training points. No training step — it memorizes data.</p><ul><li>Small k → noisy (overfits); large k → too smooth (underfits).</li><li>Distance-based → <b>always scale features</b>.</li></ul>`,
                            c: `from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
X, y = load_wine(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0)
for k in [1, 3, 5, 11, 21]:
    raw = KNeighborsClassifier(k).fit(Xtr, ytr).score(Xte, yte)
    sc = make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(Xtr, ytr).score(Xte, yte)
    print(f"k={k:2d}  unscaled={raw:.2f}  scaled={sc:.2f}")`,
                            k: "Find the k in 1..15 with best scaled test accuracy on wine (same split) and store it in <code>best_k</code> (any of the tied best is fine).",
                            s: `from sklearn.datasets import load_wine
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
X, y = load_wine(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0)
scores = {k: make_pipeline(StandardScaler(), KNeighborsClassifier(k)).fit(Xtr, ytr).score(Xte, yte) for k in range(1, 16)}
best_k = max(scores, key=scores.get)
print(best_k, scores[best_k])`, ch: `assert 1 <= best_k <= 15
print("best k:", best_k)`},
                        {
                            id: "trees", t: "Decision trees & random forests", m: 30, b: `<p>A decision tree asks yes/no questions on features. Easy to explain, but a single deep tree overfits.</p><p>A <b>random forest</b> averages many trees trained on random samples & features — far more accurate. <b>Gradient boosting</b> (XGBoost, LightGBM) builds trees that fix the previous trees' errors; it wins most tabular competitions.</p><ul><li>Key knobs: <code>max_depth</code>, <code>n_estimators</code>, <code>min_samples_leaf</code></li><li><code>feature_importances_</code> shows what the model relies on.</li></ul>`,
                            c: `from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
d = load_breast_cancer()
Xtr, Xte, ytr, yte = train_test_split(d.data, d.target, random_state=0)
for m in [DecisionTreeClassifier(random_state=0), RandomForestClassifier(200, random_state=0), GradientBoostingClassifier(random_state=0)]:
    m.fit(Xtr, ytr)
    print(f"{type(m).__name__:28s} train={m.score(Xtr,ytr):.3f} test={m.score(Xte,yte):.3f}")
rf = RandomForestClassifier(200, random_state=0).fit(Xtr, ytr)
top = sorted(zip(rf.feature_importances_, d.feature_names), reverse=True)[:3]
for imp, name in top: print(f"{name}: {imp:.3f}")`,
                            k: "Train a DecisionTreeClassifier with <code>max_depth=3</code> on iris (all data) and store its depth via <code>.get_depth()</code> in <code>depth</code>.",
                            s: `from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
depth = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X, y).get_depth()`, ch: `assert depth == 3`
                        },
                        {
                            id: "metrics", t: "Evaluation metrics", m: 30, b: `<p>Accuracy lies on imbalanced data (99% "not fraud" = 99% accurate, 0% useful).</p><ul><li><b>Precision</b>: of predicted positives, how many were right?</li><li><b>Recall</b>: of actual positives, how many did we catch?</li><li><b>F1</b>: harmonic mean of the two.</li><li><b>ROC-AUC</b>: ranking quality across all thresholds.</li><li>Confusion matrix: TN, FP / FN, TP.</li></ul><div class="tip">Pick the metric from the cost of mistakes: missing cancer (FN) is worse than a false alarm (FP) → optimize recall.</div>`,
                            c: `from sklearn.metrics import confusion_matrix, classification_report, precision_score, recall_score
y_true = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0]
y_pred = [1, 0, 0, 1, 0, 1, 1, 0, 0, 0]
print(confusion_matrix(y_true, y_pred))
print(classification_report(y_true, y_pred))`,
                            k: "For the lists above compute <code>p</code> = precision and <code>r</code> = recall with sklearn.",
                            s: `from sklearn.metrics import precision_score, recall_score
y_true = [1, 0, 1, 1, 0, 0, 1, 0, 1, 0]
y_pred = [1, 0, 0, 1, 0, 1, 1, 0, 0, 0]
p = precision_score(y_true, y_pred); r = recall_score(y_true, y_pred)
print(p, r)`, ch: `assert abs(p - 0.75) < 1e-9 and abs(r - 0.6) < 1e-9`
                        },
                        {
                            id: "cv", t: "Overfitting, cross-validation & tuning", m: 30, b: `<p><b>Overfitting</b>: great on training data, poor on new data (memorized noise). <b>Underfitting</b>: poor on both (model too simple). This is the bias–variance trade-off.</p><ul><li><b>K-fold cross-validation</b> gives a reliable score: <code>cross_val_score(model, X, y, cv=5)</code></li><li><b>GridSearchCV</b> tries hyper-parameter combos with CV.</li><li>Fixes for overfitting: more data, regularization, simpler model, early stopping, dropout.</li></ul>`,
                            c: `from sklearn.datasets import load_wine
from sklearn.model_selection import cross_val_score, GridSearchCV
from sklearn.ensemble import RandomForestClassifier
X, y = load_wine(return_X_y=True)
scores = cross_val_score(RandomForestClassifier(random_state=0), X, y, cv=5)
print("CV:", scores.round(3), "mean", scores.mean().round(3))
grid = GridSearchCV(RandomForestClassifier(random_state=0),
                    {"n_estimators": [50, 150], "max_depth": [2, 5, None]}, cv=5)
grid.fit(X, y)
print("best:", grid.best_params_, round(grid.best_score_, 3))`,
                            k: "Store the mean 5-fold CV accuracy of <code>LogisticRegression(max_iter=5000)</code> on iris in <code>cv_mean</code>.",
                            s: `from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
cv_mean = cross_val_score(LogisticRegression(max_iter=5000), X, y, cv=5).mean()
print(cv_mean)`, ch: `assert cv_mean > 0.9`
                        },
                        {
                            id: "features", t: "Feature engineering & pipelines", m: 30, b: `<p>Better features beat fancier models.</p><ul><li>Categorical → <code>OneHotEncoder</code>; numbers → <code>StandardScaler</code>; missing → <code>SimpleImputer</code></li><li>Create features: ratios, dates → day/month, text length, aggregates.</li><li><code>ColumnTransformer</code> + <code>Pipeline</code> keep preprocessing and model together → no data leakage, one object to save & deploy.</li></ul>`,
                            c: `import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression

df = pd.DataFrame({
  "plan": ["gold","silver","gold","bronze","silver","bronze","gold","silver"],
  "age": [34, 45, None, 23, 52, 31, 40, 28],
  "dependents": [2, 0, 1, 0, 3, 1, 2, 0],
  "enrolled": [1, 0, 1, 0, 1, 0, 1, 0]})
X, y = df.drop(columns="enrolled"), df.enrolled
pre = ColumnTransformer([
  ("num", Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())]), ["age", "dependents"]),
  ("cat", OneHotEncoder(handle_unknown="ignore"), ["plan"])])
pipe = Pipeline([("pre", pre), ("clf", LogisticRegression())]).fit(X, y)
new = pd.DataFrame({"plan": ["gold"], "age": [38], "dependents": [2]})
print("enroll probability:", pipe.predict_proba(new)[0, 1].round(3))`,
                            k: "One-hot encode <code>pd.DataFrame({\"c\": [\"a\",\"b\",\"a\",\"c\"]})</code> with <code>pd.get_dummies</code> and store the number of resulting columns in <code>ncols</code>.",
                            s: `import pandas as pd
ncols = pd.get_dummies(pd.DataFrame({"c": ["a","b","a","c"]})).shape[1]
print(ncols)`, ch: `assert ncols == 3`
                        },
                        {
                            id: "kmeans", t: "Clustering (K-Means)", m: 25, b: `<p>Unsupervised: K-Means splits data into k groups by moving k centers to the middle of their nearest points. Used for customer segmentation, grouping documents, anomaly hints.</p><ul><li>Pick k with the <b>elbow</b> method (inertia) or <b>silhouette</b> score.</li><li>Scale features first.</li></ul>`,
                            c: `import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
X, _ = make_blobs(300, centers=4, random_state=7)
for k in range(2, 7):
    km = KMeans(k, n_init=10, random_state=0).fit(X)
    print(k, round(km.inertia_), round(silhouette_score(X, km.labels_), 3))
km = KMeans(4, n_init=10, random_state=0).fit(X)
plt.scatter(X[:, 0], X[:, 1], c=km.labels_, s=12, cmap="viridis")
plt.scatter(*km.cluster_centers_.T, c="red", marker="x", s=120)
plt.title("K-Means, k=4"); plt.show()`,
                            k: "Run KMeans with k=3 on <code>make_blobs(150, centers=3, random_state=1)</code> and store the cluster sizes (sorted list) in <code>sizes</code>.",
                            s: `import numpy as np
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
X, _ = make_blobs(150, centers=3, random_state=1)
lab = KMeans(3, n_init=10, random_state=0).fit_predict(X)
sizes = sorted(np.bincount(lab).tolist())
print(sizes)`, ch: `assert sum(sizes) == 150 and len(sizes) == 3`
                        },
                        {
                            id: "pca", t: "Dimensionality reduction (PCA)", m: 20, b: `<p>PCA rotates data onto new axes ordered by how much variance they capture, so you can keep few dimensions and lose little information. Uses: visualization (to 2D), speed, noise removal.</p>`,
                            c: `from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt
X, y = load_digits(return_X_y=True)
print("original dims:", X.shape[1])
pca = PCA(n_components=0.9).fit(X)
print("dims for 90% variance:", pca.n_components_)
X2 = PCA(2).fit_transform(X)
plt.scatter(X2[:, 0], X2[:, 1], c=y, cmap="tab10", s=6)
plt.title("Handwritten digits in 2D"); plt.colorbar(); plt.show()`,
                            k: "Fit <code>PCA(2)</code> on iris and store the total explained variance ratio (sum) in <code>ev</code>.",
                            s: `from sklearn.datasets import load_iris
from sklearn.decomposition import PCA
X, _ = load_iris(return_X_y=True)
ev = PCA(2).fit(X).explained_variance_ratio_.sum()
print(ev)`, ch: `assert 0.95 < ev < 0.99`
                        }]
                },
                {
                    id: "dl", t: "Deep Learning", d: "Neural networks from scratch, then PyTorch, CNNs, RNNs and Transformers.", L: [
                        {
                            id: "nn", t: "Neurons & neural networks", m: 30, b: `<p>A neuron computes a weighted sum plus bias, then an <b>activation</b> (ReLU, sigmoid). Stack neurons into layers and you get a network that can learn non-linear patterns.</p><ul><li>Forward pass → loss → <b>backpropagation</b> (chain rule) → gradient descent update.</li><li>Activations: ReLU (hidden layers), sigmoid (binary output), softmax (multi-class).</li><li>Losses: MSE (regression), cross-entropy (classification).</li></ul><p>Below, a 2-layer network learns XOR — something no linear model can do — in pure NumPy.</p>`,
                            c: `import numpy as np
rng = np.random.default_rng(0)
X = np.array([[0,0],[0,1],[1,0],[1,1]], float)
y = np.array([[0],[1],[1],[0]], float)
W1, b1 = rng.normal(0, 1, (2, 8)), np.zeros(8)
W2, b2 = rng.normal(0, 1, (8, 1)), np.zeros(1)
sig = lambda z: 1 / (1 + np.exp(-z))
lr = 1.0
for epoch in range(3000):
    h = np.tanh(X @ W1 + b1)          # forward
    out = sig(h @ W2 + b2)
    loss = np.mean((out - y) ** 2)
    d_out = 2 * (out - y) / len(X) * out * (1 - out)   # backward
    dW2, db2 = h.T @ d_out, d_out.sum(0)
    d_h = d_out @ W2.T * (1 - h ** 2)
    dW1, db1 = X.T @ d_h, d_h.sum(0)
    W1 -= lr * dW1; b1 -= lr * db1; W2 -= lr * dW2; b2 -= lr * db2
    if epoch % 1000 == 0: print("epoch", epoch, "loss", round(loss, 4))
print("predictions:", out.round(2).ravel())`,
                            k: "Implement <code>relu(x)</code> and <code>softmax(x)</code> for NumPy arrays. softmax output must sum to 1.",
                            s: `import numpy as np
def relu(x): return np.maximum(0, x)
def softmax(x):
    e = np.exp(x - np.max(x))
    return e / e.sum()`, ch: `import numpy as np
assert (relu(np.array([-1, 2])) == np.array([0, 2])).all()
s = softmax(np.array([1.0, 2.0, 3.0])); assert abs(s.sum() - 1) < 1e-9 and s.argmax() == 2`},
                        {
                            id: "mlp", t: "Training an MLP (sklearn)", m: 20, b: `<p>Before frameworks, try <code>MLPClassifier</code>: a real multi-layer neural net with Adam optimizer and early stopping, in a few lines.</p><ul><li><code>hidden_layer_sizes=(64, 32)</code> = two hidden layers</li><li>Neural nets need scaled inputs.</li></ul>`,
                            c: `from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
X, y = load_digits(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0)
net = make_pipeline(StandardScaler(), MLPClassifier((64, 32), max_iter=300, random_state=0))
net.fit(Xtr, ytr)
print("digit accuracy:", round(net.score(Xte, yte), 3))`,
                            k: "Train an MLP with one hidden layer of 16 units on the digits split above; store test accuracy in <code>acc</code> (> 0.9).",
                            s: `from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
X, y = load_digits(return_X_y=True)
Xtr, Xte, ytr, yte = train_test_split(X, y, random_state=0)
acc = make_pipeline(StandardScaler(), MLPClassifier((16,), max_iter=500, random_state=0)).fit(Xtr, ytr).score(Xte, yte)`, ch: `assert acc > 0.9`
                        },
                        {
                            id: "torch", t: "PyTorch essentials", m: 40, run: false, b: `<p>PyTorch is the industry standard for deep learning (TensorFlow/Keras is the other major one). It can't run in this browser, so <b>read the code here and run it in Google Colab</b> (free GPU) or locally with <code>pip install torch</code>.</p><ul><li><b>Tensor</b>: a NumPy-like array that can live on GPU and track gradients.</li><li><b>nn.Module</b>: your model class; define layers in <code>__init__</code>, logic in <code>forward</code>.</li><li><b>The training loop</b>: zero_grad → forward → loss → backward → step. Memorize it.</li><li><code>DataLoader</code> batches & shuffles data.</li></ul>`,
                            c: `# Run in Colab or locally:  pip install torch
import torch, torch.nn as nn
from torch.utils.data import TensorDataset, DataLoader

X = torch.randn(1000, 20); y = (X[:, 0] + X[:, 1] > 0).long()
loader = DataLoader(TensorDataset(X, y), batch_size=32, shuffle=True)

class Net(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(nn.Linear(20, 64), nn.ReLU(), nn.Dropout(0.2), nn.Linear(64, 2))
    def forward(self, x):
        return self.layers(x)

device = "cuda" if torch.cuda.is_available() else "cpu"
model = Net().to(device)
opt = torch.optim.Adam(model.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()

for epoch in range(5):
    model.train()
    for xb, yb in loader:
        xb, yb = xb.to(device), yb.to(device)
        opt.zero_grad()
        loss = loss_fn(model(xb), yb)
        loss.backward()
        opt.step()
    print(epoch, loss.item())

model.eval()
with torch.no_grad():
    acc = (model(X.to(device)).argmax(1).cpu() == y).float().mean()
print("accuracy", acc.item())
torch.save(model.state_dict(), "model.pt")`},
                        {
                            id: "cnn", t: "CNNs for images", m: 30, run: false, b: `<p>Convolutional networks slide small filters across an image to detect edges, then shapes, then objects. They power image classification, detection (YOLO) and medical imaging.</p><ul><li>Layers: <code>Conv2d → ReLU → MaxPool</code> repeated, then <code>Linear</code>.</li><li><b>Transfer learning</b>: start from a pretrained ResNet/EfficientNet and fine-tune — the practical default.</li><li>Data augmentation (flips, crops) fights overfitting.</li></ul>`,
                            c: `# PyTorch — run in Colab
import torch.nn as nn
from torchvision import models

class SmallCNN(nn.Module):
    def __init__(self, n_classes=10):
        super().__init__()
        self.features = nn.Sequential(
            nn.Conv2d(3, 32, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2),
            nn.Conv2d(32, 64, 3, padding=1), nn.ReLU(), nn.MaxPool2d(2))
        self.head = nn.Sequential(nn.Flatten(), nn.Linear(64 * 8 * 8, 128), nn.ReLU(), nn.Linear(128, n_classes))
    def forward(self, x):          # x: (batch, 3, 32, 32)
        return self.head(self.features(x))

# Transfer learning in 3 lines:
resnet = models.resnet18(weights="DEFAULT")
for p in resnet.parameters(): p.requires_grad = False
resnet.fc = nn.Linear(resnet.fc.in_features, 5)   # 5 new classes`},
                        {
                            id: "seq", t: "RNNs, attention & Transformers", m: 30, run: false, b: `<p>Sequences (text, time series) need memory. <b>RNNs/LSTMs</b> process tokens one by one; <b>Transformers</b> use <b>self-attention</b> to let every token look at every other token at once — faster and far more powerful. GPT, Claude, BERT and Llama are all Transformers.</p><ul><li>Attention(Q, K, V) = softmax(QKᵀ / √d) · V</li><li>Encoder (BERT: understanding) vs decoder (GPT: generation).</li><li>Positional encoding tells the model token order.</li></ul><p>The core attention math runs fine in NumPy — try it in the Playground:</p>`,
                            c: `import numpy as np
def attention(Q, K, V):
    scores = Q @ K.T / np.sqrt(K.shape[1])
    w = np.exp(scores - scores.max(1, keepdims=True))
    w /= w.sum(1, keepdims=True)
    return w @ V, w

rng = np.random.default_rng(0)
tokens = rng.normal(size=(4, 8))      # 4 tokens, 8-dim embeddings
out, weights = attention(tokens, tokens, tokens)
print(weights.round(2))`}]
                },
                {
                    id: "nlp", t: "NLP & Generative AI", d: "Text processing, embeddings, LLMs, prompting and RAG — the hottest skills right now.", L: [
                        {
                            id: "text", t: "Text preprocessing & TF-IDF", m: 25, b: `<p>Models need numbers. Classic NLP turns text into vectors:</p><ul><li>Clean: lowercase, strip punctuation, tokenize.</li><li><b>Bag of words</b>: count each word.</li><li><b>TF-IDF</b>: weight words that are frequent in a document but rare overall.</li></ul><p>TF-IDF + logistic regression is still a strong, fast baseline for classification.</p>`,
                            c: `from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline
texts = ["great product, love it", "terrible, broke in a day", "works great and fast",
         "awful support, never again", "love the quality", "waste of money, terrible"]
labels = [1, 0, 1, 0, 1, 0]
clf = make_pipeline(TfidfVectorizer(), LogisticRegression()).fit(texts, labels)
for t in ["love it, fast delivery", "terrible waste"]:
    print(t, "->", "positive" if clf.predict([t])[0] else "negative")`,
                            k: "Use <code>CountVectorizer</code> on <code>[\"ai is fun\", \"ml is fun too\"]</code> and store the vocabulary size in <code>vocab</code>.",
                            s: `from sklearn.feature_extraction.text import CountVectorizer
vocab = len(CountVectorizer().fit(["ai is fun", "ml is fun too"]).vocabulary_)
print(vocab)`, ch: `assert vocab == 5`
                        },
                        {
                            id: "embed", t: "Embeddings & semantic search", m: 25, b: `<p>An <b>embedding</b> is a dense vector capturing meaning: similar texts get nearby vectors. Real embeddings come from models (sentence-transformers, OpenAI, Voyage), but the search logic is the same: embed query → cosine similarity → top-k.</p><p>Vector databases (FAISS, Chroma, pgvector, Pinecone) do this at scale.</p>`,
                            c: `import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
docs = ["How to apply for a Kerala visa extension",
        "Python list comprehension tutorial",
        "Best holiday packages to Dubai",
        "Train a random forest in scikit-learn",
        "Forex exchange rates for travellers"]
vec = TfidfVectorizer().fit(docs)
D = vec.transform(docs).toarray()
def search(q, k=2):
    v = vec.transform([q]).toarray()[0]
    sims = D @ v / (np.linalg.norm(D, axis=1) * np.linalg.norm(v) + 1e-9)
    return [(docs[i], round(sims[i], 2)) for i in sims.argsort()[::-1][:k]]
print(search("scikit-learn forest model"))
print(search("currency exchange"))`,
                            k: "Write <code>top1(query)</code> using the code above that returns only the best-matching document string. <code>top1(\"python tutorial\")</code> should return the Python doc.",
                            s: `import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
docs = ["How to apply for a Kerala visa extension","Python list comprehension tutorial","Best holiday packages to Dubai","Train a random forest in scikit-learn","Forex exchange rates for travellers"]
vec = TfidfVectorizer().fit(docs); D = vec.transform(docs).toarray()
def top1(q):
    v = vec.transform([q]).toarray()[0]
    return docs[int((D @ v).argmax())]`, ch: `assert "Python" in top1("python tutorial")`
                        },
                        {
                            id: "llm", t: "LLMs & prompt engineering", m: 25, run: false, b: `<p>Large language models predict the next token, trained on huge text then tuned to follow instructions. As a developer you mostly <b>call them via API</b> and engineer prompts.</p><ul><li>Be specific: role, task, context, format, examples (few-shot).</li><li>Ask for structured output (JSON) to use in code.</li><li>Control randomness with <code>temperature</code>.</li><li>Know limits: hallucination, context-window size, cost per token.</li><li>Tool use / function calling lets an LLM call your code — the basis of AI agents.</li></ul><div class="tip">API keys never go in frontend code. Keep them in environment variables on a server.</div>`,
                            c: `# pip install anthropic     (run locally; set ANTHROPIC_API_KEY env variable)
import anthropic, json
client = anthropic.Anthropic()

prompt = """You are an HR assistant. Classify the employee question into one of:
benefits, payroll, leave, other. Reply only as JSON: {"category": ..., "confidence": 0-1}

Question: When does my health insurance coverage start after joining?"""

msg = client.messages.create(
    model="claude-sonnet-5-5",
    max_tokens=200,
    messages=[{"role": "user", "content": prompt}],
)
result = json.loads(msg.content[0].text)
print(result)`},
                        {
                            id: "rag", t: "RAG: chat with your documents", m: 30, b: `<p><b>Retrieval-Augmented Generation</b>: instead of retraining, fetch relevant chunks of your documents and paste them into the prompt. It's the #1 enterprise GenAI pattern (HR policy bots, support assistants).</p><ul><li>1. Split documents into chunks</li><li>2. Embed chunks → store in a vector DB</li><li>3. Embed the question → retrieve top-k chunks</li><li>4. Prompt the LLM: "Answer using only this context…"</li></ul><p>Frameworks: LangChain, LlamaIndex — but build it by hand once first. Below are steps 1–4 with the LLM call replaced by a printed prompt.</p>`,
                            c: `import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
policy = """Health coverage begins on the first of the month after 30 days of employment.
Dental and vision plans are optional and can be added during open enrollment.
Open enrollment runs every November for coverage starting January 1.
Employees may add dependents within 30 days of a qualifying life event such as marriage or birth.
401k matching is 4 percent and vests after one year."""
chunks = [c.strip() for c in policy.split(".") if c.strip()]
vec = TfidfVectorizer().fit(chunks); E = vec.transform(chunks).toarray()

def retrieve(q, k=2):
    v = vec.transform([q]).toarray()[0]
    return [chunks[i] for i in (E @ v).argsort()[::-1][:k]]

q = "When can I add my new baby to my plan?"
context = retrieve(q)
prompt = "Answer only from the context." + " Context: " + " | ".join(context) + " Question: " + q
print(prompt)`,
                            k: "Change <code>q</code> to ask about the 401k and store the retrieved chunks in <code>ctx</code>. The first chunk should mention <code>401k</code>.",
                            s: `import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
policy = "Health coverage begins on the first of the month after 30 days of employment. Dental and vision plans are optional and can be added during open enrollment. Open enrollment runs every November for coverage starting January 1. Employees may add dependents within 30 days of a qualifying life event such as marriage or birth. 401k matching is 4 percent and vests after one year."
chunks = [c.strip() for c in policy.split(".") if c.strip()]
vec = TfidfVectorizer().fit(chunks); E = vec.transform(chunks).toarray()
v = vec.transform(["what is the 401k match"]).toarray()[0]
ctx = [chunks[i] for i in (E @ v).argsort()[::-1][:2]]
print(ctx)`, ch: `assert "401k" in ctx[0]`
                        },
                        {
                            id: "agents", t: "AI agents & tool use", m: 20, b: `<p>An <b>agent</b> is an LLM in a loop: it decides which tool to call (search, database, calculator, your API), reads the result, and repeats until done. Your job as a developer: define tools clearly, validate inputs, limit permissions, log everything.</p><p>The loop below fakes the LLM's decisions so you can see the control flow.</p>`,
                            c: `def get_balance(user): return {"asha": 1200, "ravi": 300}.get(user, 0)
def convert(amount, rate): return round(amount * rate, 2)
TOOLS = {"get_balance": get_balance, "convert": convert}

# In real life the LLM returns these steps as JSON tool calls
plan = [("get_balance", {"user": "asha"}), ("convert", {"amount": None, "rate": 0.012})]
last = None
for name, args in plan:
    if "amount" in args and args["amount"] is None: args["amount"] = last
    last = TOOLS[name](**args)
    print(f"tool {name}({args}) -> {last}")
print("final answer: Asha has", last, "USD")`}]
                },
                {
                    id: "ops", t: "MLOps & Career", d: "Ship models to production and become hireable as a Python AI/ML developer.", L: [
                        {
                            id: "tools", t: "Dev setup: Git, venv, Jupyter", m: 20, run: false, b: `<ul><li><b>Virtual environments</b>: one per project so versions don't clash — <code>python -m venv .venv</code>, or use <code>uv</code>/<code>conda</code>.</li><li><b>requirements.txt / pyproject.toml</b> pin your dependencies.</li><li><b>Git</b>: branch, commit small, write clear messages, push to GitHub — your public portfolio.</li><li><b>Jupyter / Colab</b> for exploration; move stable code into <code>.py</code> modules with tests.</li><li><b>VS Code</b> + Python & Jupyter extensions.</li></ul>`,
                            c: `# terminal
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\activate
pip install numpy pandas scikit-learn matplotlib jupyter
pip freeze > requirements.txt

git init
git add . && git commit -m "EDA + baseline model"
git checkout -b feature/random-forest
git push -u origin feature/random-forest`},
                        {
                            id: "save", t: "Saving models & experiment tracking", m: 15, b: `<p>A trained model is a file. Save the <b>whole pipeline</b> (preprocessing + model) so predictions in production match training.</p><ul><li><code>joblib.dump / load</code> for sklearn; <code>torch.save(state_dict)</code> for PyTorch.</li><li>Track runs, params and metrics with <b>MLflow</b> or Weights & Biases.</li><li>Version data and models along with code.</li></ul>`,
                            c: `import joblib
from sklearn.datasets import load_iris
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
X, y = load_iris(return_X_y=True)
pipe = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500)).fit(X, y)
joblib.dump(pipe, "iris_model.joblib")
loaded = joblib.load("iris_model.joblib")
print("reloaded prediction:", loaded.predict([[5.1, 3.5, 1.4, 0.2]]))`,
                            k: "Save any fitted model with joblib, load it back into <code>m2</code>, and check it can <code>predict</code>.",
                            s: `import joblib
from sklearn.datasets import load_iris
from sklearn.tree import DecisionTreeClassifier
X, y = load_iris(return_X_y=True)
joblib.dump(DecisionTreeClassifier().fit(X, y), "m.joblib")
m2 = joblib.load("m.joblib")`, ch: `assert hasattr(m2, "predict")`
                        },
                        {
                            id: "api", t: "Serving models with FastAPI & Docker", m: 30, run: false, b: `<p>To be useful, a model sits behind an API. <b>FastAPI</b> is the go-to: type-checked inputs via Pydantic, auto docs at <code>/docs</code>. Package it with <b>Docker</b>, deploy to AWS/GCP/Azure, Render or Hugging Face Spaces. Quick demos: <b>Streamlit</b> or Gradio.</p><ul><li>Monitor in production: latency, errors, and <b>data drift</b> (inputs changing over time).</li><li>Retrain on a schedule or when metrics drop.</li></ul>`,
                            c: `# app.py  —  pip install fastapi uvicorn joblib scikit-learn
from fastapi import FastAPI
from pydantic import BaseModel
import joblib

app = FastAPI(title="Iris API")
model = joblib.load("iris_model.joblib")

class Flower(BaseModel):
    sepal_length: float
    sepal_width: float
    petal_length: float
    petal_width: float

@app.post("/predict")
def predict(f: Flower):
    x = [[f.sepal_length, f.sepal_width, f.petal_length, f.petal_width]]
    return {"class": int(model.predict(x)[0])}

# run:  uvicorn app:app --reload   then open http://127.0.0.1:8000/docs

# Dockerfile
# FROM python:3.12-slim
# WORKDIR /app
# COPY . .
# RUN pip install -r requirements.txt
# CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]`},
                        {
                            id: "sql", t: "SQL for ML developers", m: 20, b: `<p>Most company data sits in databases. You must write SELECT, WHERE, JOIN, GROUP BY and window functions confidently — it's tested in nearly every data/ML interview. Python's built-in <code>sqlite3</code> lets you practise right here.</p>`,
                            c: `import sqlite3, pandas as pd
con = sqlite3.connect(":memory:")
pd.DataFrame({"emp": ["Asha","Ravi","Meera","Jo"], "dept": ["Dev","Dev","HR","HR"], "salary": [18, 9, 15, 5]}).to_sql("emp", con)
q = """SELECT dept, COUNT(*) AS n, AVG(salary) AS avg_sal
       FROM emp GROUP BY dept ORDER BY avg_sal DESC"""
print(pd.read_sql(q, con))
print(pd.read_sql("SELECT emp, salary, RANK() OVER (ORDER BY salary DESC) AS rnk FROM emp", con))`,
                            k: "Using the same table, store in <code>top</code> the name of the highest-paid employee via a SQL query.",
                            s: `import sqlite3, pandas as pd
con = sqlite3.connect(":memory:")
pd.DataFrame({"emp":["Asha","Ravi","Meera","Jo"],"dept":["Dev","Dev","HR","HR"],"salary":[18,9,15,5]}).to_sql("emp", con)
top = con.execute("SELECT emp FROM emp ORDER BY salary DESC LIMIT 1").fetchone()[0]`, ch: `assert top == "Asha"`
                        },
                        {
                            id: "projects", t: "Portfolio projects", m: 15, run: false, b: `<p>Recruiters hire from projects, not certificates. Build 4–5 end-to-end projects, each with a README, clean code, metrics and a live demo:</p><ul><li><b>Tabular ML</b>: employee attrition or benefits-enrollment prediction (your HCM domain knowledge is a real edge).</li><li><b>Time series</b>: sales or travel-booking demand forecasting.</li><li><b>Computer vision</b>: document/ID classification with transfer learning.</li><li><b>NLP</b>: support-ticket classifier or sentiment API.</li><li><b>GenAI</b>: RAG chatbot over HR policy PDFs, deployed with FastAPI + Streamlit.</li></ul><p>Write a short blog post or LinkedIn post for each one.</p>`,
                            c: `# Project README template
# 1. Problem — who has it, why it matters
# 2. Data — source, size, cleaning steps
# 3. Approach — baseline vs final model, why
# 4. Results — metric table, charts, error analysis
# 5. Demo — link + screenshot
# 6. How to run — setup commands
# 7. What I'd do next`},
                        {
                            id: "interview", t: "Interview prep & 90-day plan", m: 15, run: false, b: `<h3>Common interview topics</h3><ul><li>Python: data structures, OOP, generators, decorators, complexity (Big-O)</li><li>ML: bias–variance, regularization, metrics choice, leakage, class imbalance, trees vs linear models</li><li>DL: backprop, activations, overfitting fixes, attention</li><li>GenAI: RAG design, embeddings, prompt design, evaluation, cost</li><li>SQL + a live coding round (practise on LeetCode / HackerRank)</li><li>System design: how would you deploy & monitor this model?</li></ul><h3>A realistic 90-day plan (1–2 hrs/day)</h3><ul><li><b>Weeks 1–3</b>: Python Foundations + Intermediate (you already code — move fast)</li><li><b>Weeks 4–5</b>: NumPy, Pandas, visualization, Math for ML</li><li><b>Weeks 6–9</b>: Machine Learning module + 2 projects</li><li><b>Weeks 10–11</b>: Deep learning with PyTorch in Colab + 1 project</li><li><b>Week 12–13</b>: NLP & GenAI, RAG project, MLOps deploy, interview practice</li></ul>`,
                            c: `# Daily habit
# 1. One topic here: read, run the example, solve the challenge
# 2. Mark it complete
# 3. Commit something to GitHub
# 4. Weekly: one Kaggle notebook or one project feature`}]
                }
            ]
};

// Interview questions per module: [level, question, answer]. "B" = basic, "S" = senior (~7 years experience).
window.PYML_DATA.pyml.IQ = {
    py: [
        ["B", `What is the difference between a list and a tuple?`, `<p>Lists are mutable (append, remove, reassign items); tuples are immutable. Because tuples can't change they are hashable when their items are, so they can be dict keys or set members, and they are slightly smaller and faster to create. Use tuples for fixed records (<code>(lat, lon)</code>), lists for collections that grow.</p>`],
        ["B", `What do <code>*args</code> and <code>**kwargs</code> do?`, `<p><code>*args</code> collects extra positional arguments into a tuple; <code>**kwargs</code> collects extra keyword arguments into a dict. At a call site, <code>*</code> and <code>**</code> unpack a sequence or mapping into arguments. Common in wrappers and decorators that forward arguments.</p>`],
        ["B", `What is the difference between <code>==</code> and <code>is</code>?`, `<p><code>==</code> compares values (calls <code>__eq__</code>); <code>is</code> compares identity (same object in memory). Use <code>is</code> only for singletons like <code>None</code>: <code>if x is None</code>. Small ints and some strings are cached, so <code>is</code> can accidentally look like it works for values — never rely on that.</p>`],
        ["S", `Explain the mutable default argument bug and how to fix it.`, `<p>Default values are evaluated <b>once</b>, when the <code>def</code> runs, not on every call. So <code>def add(x, items=[])</code> shares one list across calls and it keeps growing. Fix: use <code>None</code> as a sentinel — <code>def add(x, items=None): items = [] if items is None else items</code>. The same applies to dicts, sets and any mutable object (including <code>datetime.now()</code> frozen at import time).</p>`],
        ["S", `How does Python manage memory? What is reference counting and why do we still need a garbage collector?`, `<p>CPython frees most objects immediately via <b>reference counting</b>: every object tracks how many references point at it and is deallocated when the count reaches zero. Reference counting can't free <b>cycles</b> (a → b → a), so a generational <b>cyclic GC</b> periodically finds unreachable cycles. Large allocations go through <code>pymalloc</code> arenas for small objects. Practical consequences: avoid huge cycles with <code>__del__</code>, use <code>weakref</code> for caches/back-references, and use <code>tracemalloc</code> to find leaks.</p>`],
        ["S", `How are dicts implemented, and what is the complexity of lookup? What makes a good key?`, `<p>A dict is an open-addressing hash table (compact layout since 3.6, insertion order guaranteed since 3.7). Lookup, insert and delete are O(1) average, O(n) worst case with many collisions. Keys must be hashable and their hash must not change while stored — so immutable types. If you define <code>__eq__</code> on a class you must define a consistent <code>__hash__</code> (equal objects must have equal hashes) or set it to <code>None</code>.</p>`],
        ["S", `Shallow copy vs deep copy — when does it matter?`, `<p><code>copy.copy</code>, <code>list(x)</code>, <code>x[:]</code> and <code>dict.copy()</code> create a new outer container but share the inner objects. <code>copy.deepcopy</code> recursively copies everything (handles cycles via a memo dict). It matters with nested mutable data: modifying <code>b[0].append(1)</code> after a shallow copy also changes <code>a</code>. Deep copies are slow on large structures — often better to design with immutable data.</p>`],
        ["S", `How do you structure error handling in a production Python service?`, `<ul><li>Catch specific exceptions, never a bare <code>except:</code> (it swallows <code>KeyboardInterrupt</code>/<code>SystemExit</code>).</li><li>Define a small hierarchy of domain exceptions; translate low-level errors at boundaries with <code>raise AppError(...) from e</code> to keep the cause chain.</li><li>Use <code>finally</code>/context managers for cleanup; log with <code>logger.exception</code> once, at the boundary, not at every layer.</li><li>Retry only idempotent operations, with backoff; fail fast on programmer errors.</li></ul>`]
    ],
    adv: [
        ["B", `What is the difference between <code>@staticmethod</code> and <code>@classmethod</code>?`, `<p>A classmethod receives the class (<code>cls</code>) as its first argument, so it works with inheritance — typical for alternative constructors like <code>Date.from_string(...)</code>. A staticmethod receives nothing implicit; it is a plain function namespaced in the class.</p>`],
        ["B", `What is a generator and why use one?`, `<p>A function with <code>yield</code> returns a lazy iterator that produces values one at a time and keeps its local state between calls. It uses constant memory regardless of how many items it yields, so it's ideal for streaming large files, infinite sequences and pipelines (<code>(x*x for x in data)</code>).</p>`],
        ["S", `Explain the MRO and how <code>super()</code> works with multiple inheritance.`, `<p>Python computes the Method Resolution Order with <b>C3 linearization</b> (see <code>Cls.__mro__</code>). <code>super()</code> doesn't mean "my parent" — it means "the next class in the MRO of the instance's type". That's why cooperative multiple inheritance works only if every class calls <code>super().__init__(**kwargs)</code> and accepts/forwards kwargs. Diamond hierarchies then call each base exactly once.</p>`],
        ["S", `What is the iterator protocol? Implement a class that can be iterated twice.`, `<p>An <b>iterable</b> has <code>__iter__</code> returning an iterator; an <b>iterator</b> has <code>__next__</code> (raising <code>StopIteration</code> at the end) and <code>__iter__</code> returning itself. To be re-iterable, the container's <code>__iter__</code> must return a <i>new</i> iterator each time — e.g. make <code>__iter__</code> a generator: <code>def __iter__(self): yield from self._items</code>. A generator object itself is single-use.</p>`],
        ["S", `How do decorators work, and what goes wrong if you forget <code>functools.wraps</code>?`, `<p><code>@d</code> on <code>f</code> is just <code>f = d(f)</code> at definition time. Without <code>@wraps(fn)</code> the wrapper replaces <code>__name__</code>, <code>__doc__</code>, <code>__module__</code>, <code>__qualname__</code> and <code>__wrapped__</code>, which breaks logging, debugging, docs, pickling and frameworks that introspect signatures (FastAPI, pytest fixtures, Click). Decorators with arguments need three levels: factory → decorator → wrapper.</p>`],
        ["S", `When would you choose a dataclass vs a NamedTuple vs a Pydantic model?`, `<ul><li><b>NamedTuple</b>: immutable, tuple-compatible, lightweight records.</li><li><b>dataclass</b>: mutable (or <code>frozen=True</code>) classes with generated <code>__init__</code>/<code>__repr__</code>/<code>__eq__</code>, optional <code>slots=True</code>; no runtime validation.</li><li><b>Pydantic</b>: validation and parsing of untrusted input (APIs, config, LLM output) with type coercion and JSON schema — slower, but the right tool at system boundaries.</li></ul>`],
        ["S", `Do type hints affect runtime? How do you use them effectively in a large codebase?`, `<p>No — CPython ignores annotations at runtime (they're stored in <code>__annotations__</code>; libraries like Pydantic read them). Value comes from static checking: run <code>mypy</code>/<code>pyright</code> in CI, start with strict mode on new modules, use <code>Protocol</code> for duck typing, <code>TypedDict</code> for JSON-like dicts, generics (<code>TypeVar</code>/PEP 695 syntax) for reusable containers, and avoid <code>Any</code> leaking across module boundaries.</p>`]
    ],
    pro: [
        ["B", `What does the <code>with</code> statement guarantee?`, `<p>It calls <code>__enter__</code> at the start and <code>__exit__</code> when the block ends — whether normally, via <code>return</code>, or via an exception. That guarantees cleanup (closing files, releasing locks, committing/rolling back transactions).</p>`],
        ["B", `What is the GIL?`, `<p>The Global Interpreter Lock lets only one thread execute Python bytecode at a time in CPython. Threads still help for I/O-bound work (the GIL is released while waiting), but CPU-bound pure-Python code doesn't speed up with threads — use processes, vectorized libraries or native extensions instead. Python 3.13 has an experimental free-threaded build.</p>`],
        ["S", `asyncio vs threads vs multiprocessing — how do you choose for a real workload?`, `<ul><li><b>Many concurrent I/O waits</b> (thousands of HTTP/DB calls): asyncio — cheap tasks, explicit await points, but the whole stack must be async.</li><li><b>Blocking I/O libraries</b> or modest concurrency: threads (<code>ThreadPoolExecutor</code>), or <code>asyncio.to_thread</code> from async code.</li><li><b>CPU-bound Python</b>: <code>ProcessPoolExecutor</code>/multiprocessing; mind pickling cost and memory per process.</li><li>Numeric work: vectorize with NumPy first — it releases the GIL.</li></ul>`],
        ["S", `What happens if you call a blocking function inside an async coroutine? How do you fix it?`, `<p>It blocks the event loop thread, so every other task stalls — latency spikes for all requests. Fixes: use async libraries (<code>httpx</code>, <code>asyncpg</code>), offload with <code>await asyncio.to_thread(fn)</code> or <code>loop.run_in_executor</code>, and detect it with asyncio debug mode (<code>PYTHONASYNCIODEBUG=1</code> logs slow callbacks).</p>`],
        ["S", `What is a descriptor and where does Python itself use them?`, `<p>An object with <code>__get__</code> (and optionally <code>__set__</code>/<code>__delete__</code>) stored as a class attribute; attribute access on instances is routed through it. Data descriptors (with <code>__set__</code>) take priority over the instance <code>__dict__</code>. Python uses them for <code>property</code>, methods (functions are descriptors that bind <code>self</code>), <code>classmethod</code>, <code>staticmethod</code> and <code>__slots__</code>. ORMs use them for fields.</p>`],
        ["S", `How would you profile and speed up a slow Python service?`, `<ol><li>Measure in production-like conditions: request timing, <code>py-spy</code> (sampling, no code change) or <code>cProfile</code> + snakeviz to find hot functions.</li><li>Fix algorithms and I/O first: N+1 queries, missing indexes, sequential network calls that could be concurrent, missing caching.</li><li>Then CPU: vectorize, use built-ins, avoid repeated work (<code>lru_cache</code>), move hot loops to NumPy/Cython/Rust if needed.</li><li>Check memory with <code>tracemalloc</code>; re-measure after each change.</li></ol>`],
        ["S", `When would you use a metaclass, and what would you use instead?`, `<p>Metaclasses customize class creation — registries, enforcing interfaces, auto-generating attributes (Django models, SQLAlchemy declarative, Enum). They're rarely needed in application code because they conflict when combining classes with different metaclasses and are hard to read. Prefer <code>__init_subclass__</code> (registries, validation), class decorators (modifying a class after creation) or <code>__set_name__</code> on descriptors.</p>`],
        ["S", `How do you test code that calls external services?`, `<p>Separate pure logic from I/O, inject clients (constructor/function arguments) so tests pass fakes, and use <code>unittest.mock.patch</code> where the dependency is looked up (patch <code>mymodule.requests</code>, not <code>requests</code>). Use contract tests or recorded responses (VCR-style) for the HTTP layer, and a few integration tests against real dependencies via Docker/Testcontainers in CI.</p>`]
    ],
    data: [
        ["B", `What is vectorization and why is NumPy faster than Python loops?`, `<p>Vectorized operations apply to whole arrays in compiled C loops over contiguous, typed memory — no per-element interpreter overhead, no boxing of Python objects, and SIMD where possible. Typical speed-ups are 10–100×.</p>`],
        ["B", `<code>loc</code> vs <code>iloc</code> in Pandas?`, `<p><code>loc</code> selects by label (index values and column names, end-inclusive slices); <code>iloc</code> selects by integer position (end-exclusive slices). Use boolean masks with <code>loc</code>: <code>df.loc[df.age &gt; 30, "name"]</code>.</p>`],
        ["S", `Explain broadcasting rules with an example where it silently gives a wrong answer.`, `<p>Shapes are compared from the right; dimensions are compatible if equal or one of them is 1, which is stretched. Danger: subtracting a column-mean vector of shape <code>(n,)</code> from an <code>(n, n)</code> matrix broadcasts across columns instead of rows; or <code>(n,1) - (n,)</code> produces an <code>(n, n)</code> matrix instead of an error. Defend with explicit <code>keepdims=True</code>, <code>reshape</code>, and shape assertions.</p>`],
        ["S", `What is <code>SettingWithCopyWarning</code> and how do you avoid it?`, `<p>It warns that you may be modifying a temporary copy produced by chained indexing (<code>df[df.x &gt; 0]["y"] = 1</code>), so the original frame may not change. Use a single <code>.loc[mask, "y"] = 1</code>, or take an explicit <code>.copy()</code> when you intend a new frame. Pandas' Copy-on-Write mode (default in 3.0) removes the ambiguity.</p>`],
        ["S", `How do you process a dataset larger than memory with Pandas?`, `<ul><li>Read only needed columns (<code>usecols</code>) with compact dtypes (<code>category</code>, downcast ints, <code>float32</code>).</li><li>Stream with <code>chunksize</code> and aggregate incrementally.</li><li>Store as Parquet (columnar, compressed, predicate pushdown).</li><li>Move to tools built for it: DuckDB/Polars (out-of-core, multi-threaded), Spark/Dask for clusters, or push the aggregation into the database with SQL.</li></ul>`],
        ["S", `Merge vs join vs concat — and what are common bugs with merges?`, `<p><code>concat</code> stacks frames along an axis; <code>merge</code> is a SQL-style join on columns; <code>join</code> is merge on the index. Common bugs: duplicate keys causing row explosion (many-to-many), mismatched key dtypes (int vs string) silently producing no matches, and NaN keys. Use <code>validate="one_to_one"</code>/<code>"many_to_one"</code> and <code>indicator=True</code> to catch them.</p>`],
        ["S", `How do you handle missing data properly in an ML pipeline?`, `<p>First understand why it's missing (random, systematic, meaningful). Options: drop rows/columns with little information; impute (median/mode, KNN, iterative) <b>fitted on training data only</b> inside a pipeline to avoid leakage; add a "was missing" indicator feature; use models that handle NaN natively (HistGradientBoosting, XGBoost/LightGBM). Document the choice and monitor missing rates in production.</p>`]
    ],
    math: [
        ["B", `What does a dot product measure?`, `<p>It sums element-wise products: <code>a·b = |a||b|cos θ</code>. It measures how aligned two vectors are — the basis of cosine similarity, linear models (<code>w·x + b</code>) and attention scores.</p>`],
        ["B", `Mean vs median — when do you prefer the median?`, `<p>The median is robust to outliers and skew (incomes, latencies, house prices). The mean is pulled by extreme values. For latency, report percentiles (p50/p95/p99) rather than the mean.</p>`],
        ["S", `Explain gradient descent and the effect of the learning rate. What are momentum and Adam?`, `<p>Gradient descent updates parameters opposite the gradient of the loss: <code>w -= lr * ∇L</code>. Too high a learning rate diverges or oscillates; too low converges slowly or stalls. Momentum accumulates a moving average of gradients to accelerate along consistent directions and damp oscillation. Adam combines momentum with per-parameter adaptive step sizes (RMS of recent gradients) plus bias correction — robust default for deep learning.</p>`],
        ["S", `What is the bias-variance trade-off?`, `<p>Expected error = bias² + variance + irreducible noise. High-bias models are too simple and underfit (high train and test error); high-variance models fit noise and overfit (low train error, high test error). Control with model complexity, regularization, more data, ensembling (bagging reduces variance, boosting reduces bias), and validate with cross-validation.</p>`],
        ["S", `Explain p-values and a common mistake teams make with A/B tests.`, `<p>A p-value is the probability of observing data at least this extreme <i>if the null hypothesis were true</i> — not the probability the null is true. Common mistakes: peeking and stopping early when p &lt; 0.05 (inflates false positives), testing many metrics without correction, and underpowered tests. Fix with a pre-registered sample size from a power analysis, sequential testing methods, and confidence intervals for effect size.</p>`],
        ["S", `Why are eigenvalues/eigenvectors important in ML?`, `<p>They describe directions a linear transformation only scales. PCA takes eigenvectors of the covariance matrix (via SVD in practice) as the directions of maximum variance; eigenvalues give the variance explained. They also explain conditioning (ratio of largest to smallest eigenvalue affects optimization speed) and spectral methods (clustering, graph embeddings).</p>`]
    ],
    ml: [
        ["B", `Supervised vs unsupervised learning?`, `<p>Supervised learning trains on labeled examples (inputs with known targets) for regression or classification. Unsupervised learning finds structure without labels — clustering, dimensionality reduction, anomaly detection.</p>`],
        ["B", `Why do we split data into train, validation and test sets?`, `<p>Train fits parameters, validation tunes hyperparameters and selects models, and the untouched test set gives an unbiased final estimate. Reusing the test set for decisions leaks information and overstates performance.</p>`],
        ["S", `What is data leakage? Give three real examples.`, `<p>Information that wouldn't be available at prediction time sneaks into training, producing great offline metrics that collapse in production. Examples: fitting a scaler/imputer on the full dataset before splitting; random splits on time-series data (future predicts past); features derived from the target (e.g. "refund_issued" when predicting fraud); duplicate users across train and test. Prevent with pipelines, time-based/grouped splits and feature audits.</p>`],
        ["S", `Precision vs recall — how do you choose the threshold for a fraud model?`, `<p>Precision = of the flagged, how many are fraud; recall = of all fraud, how many we caught. Choose by business cost: cost of a missed fraud vs cost of reviewing/blocking a good customer. Plot the precision-recall curve, compute expected cost per threshold, respect operational capacity (reviewers per day), and recalibrate over time. For imbalanced data prefer PR-AUC over ROC-AUC.</p>`],
        ["S", `How do random forests and gradient boosting differ?`, `<p>Random forests train deep trees independently on bootstrap samples with random feature subsets and average them — reduces variance, robust, few hyperparameters, parallel. Gradient boosting trains shallow trees sequentially, each fitting the residual errors of the ensemble — reduces bias, usually more accurate on tabular data, but needs tuning (learning rate, depth, n_estimators, early stopping) and is easier to overfit.</p>`],
        ["S", `How do you handle a heavily imbalanced dataset (1% positives)?`, `<ul><li>Use the right metrics: PR-AUC, recall at fixed precision, not accuracy.</li><li>Stratified splits and CV.</li><li>Class weights (<code>class_weight="balanced"</code>) or resampling (undersample majority, SMOTE) on training folds only.</li><li>Tune the decision threshold; calibrate probabilities.</li><li>Collect more positive examples if possible; consider anomaly detection framing.</li></ul>`],
        ["S", `Your model's production accuracy dropped. How do you investigate?`, `<p>Check in order: data pipeline bugs (schema changes, nulls, unit changes), <b>data drift</b> (feature distributions vs training — PSI/KS tests), <b>concept drift</b> (relationship between features and label changed), label delays or label quality issues, and training/serving skew (different preprocessing code paths). Fix with monitoring, shared feature code, retraining schedules, and shadow deployments before rollout.</p>`]
    ],
    dl: [
        ["B", `What does an activation function do, and why do we need non-linearity?`, `<p>It transforms a neuron's weighted sum. Without non-linear activations, stacked layers collapse into a single linear function, so the network couldn't model complex patterns. ReLU is the default for hidden layers; sigmoid/softmax for output probabilities.</p>`],
        ["B", `What is an epoch, a batch, and a learning rate?`, `<p>An epoch is one full pass over the training data; a batch is the subset used for one gradient update; the learning rate is the step size of each update.</p>`],
        ["S", `Explain vanishing/exploding gradients and the techniques that fixed them.`, `<p>Backprop multiplies many Jacobians; values &lt; 1 shrink gradients exponentially (early layers stop learning), &gt; 1 blow them up. Fixes: ReLU-family activations, careful initialization (He/Xavier), normalization (BatchNorm/LayerNorm), residual connections (gradient highways), gated RNNs (LSTM/GRU) and gradient clipping for exploding gradients.</p>`],
        ["S", `How does self-attention work in a Transformer?`, `<p>Each token is projected into a query, key and value. Attention weights = <code>softmax(QKᵀ / √d)</code>, and each output is the weighted sum of values — every token can directly look at every other token. Multi-head attention runs this in parallel subspaces. Positional encodings add order information. Cost is O(n²) in sequence length, which drives techniques like FlashAttention, sliding windows and KV caching.</p>`],
        ["S", `How do you reduce overfitting in a deep network?`, `<p>More/augmented data, dropout, weight decay, early stopping on validation loss, smaller model or fewer epochs, data/label smoothing, and transfer learning from a pretrained model with a lower learning rate for the backbone. Always compare against the validation curve, not just training loss.</p>`],
        ["S", `Fine-tuning vs training from scratch vs prompting an LLM — how do you decide?`, `<p>Prompting (plus RAG) is fastest and cheapest when a foundation model already has the capability. Fine-tune when you need consistent style/format, domain behaviour or a smaller cheaper model, and you have quality labeled data (parameter-efficient methods like LoRA reduce cost). Train from scratch only with massive data and a domain far from existing models. Decide with an eval set measuring quality, latency and cost.</p>`]
    ],
    nlp: [
        ["B", `What is tokenization?`, `<p>Splitting text into units a model processes. Modern LLMs use subword tokenizers (BPE/WordPiece/SentencePiece) so rare words become several tokens. Token counts drive context limits and API cost.</p>`],
        ["B", `What is TF-IDF?`, `<p>Term frequency × inverse document frequency: words frequent in a document but rare across the corpus get high weight. It's a strong, cheap baseline for search and text classification.</p>`],
        ["S", `What are embeddings and how do you choose an embedding model for search?`, `<p>Dense vectors where semantic similarity becomes geometric closeness. Choose by retrieval quality on <b>your</b> data (build a small labeled query→document set and measure recall@k), language/domain coverage, dimension (storage and speed), max input length, cost/latency, and whether you can self-host. Re-embed everything when you switch models — vectors from different models aren't comparable.</p>`],
        ["S", `How do you reduce hallucinations in an LLM application?`, `<p>Ground answers in retrieved sources (RAG) and require citations; instruct the model to say "I don't know" when context is insufficient; use structured outputs and validate them; add verification steps (second pass or tool checks); keep temperature-like randomness low where supported; and measure with an eval set that includes unanswerable questions.</p>`],
        ["S", `Explain RAG end-to-end and its main failure points.`, `<p>Ingest → chunk → embed → index; at query time embed the question, retrieve top-k (often hybrid BM25 + vectors), rerank, build a prompt with the chunks, generate with citations. Failure points: bad chunking (context split), retrieval misses (vocabulary mismatch → use hybrid/query rewriting), irrelevant chunks drowning the answer, stale indexes, permission leaks, and the model ignoring context. Evaluate retrieval and generation separately.</p>`],
        ["S", `What is prompt injection and how do you defend against it?`, `<p>Untrusted text (user input, web pages, documents, tool results) contains instructions that hijack the model. Defenses: treat model output as untrusted, give tools least privilege, require confirmation for destructive actions, separate instructions from data with clear delimiters, filter/flag suspicious content, and never put secrets in prompts. No prompt-only defense is complete — limit what a hijacked model can do.</p>`]
    ],
    ops: [
        ["B", `Why use virtual environments?`, `<p>They isolate each project's dependencies so versions don't conflict across projects and builds are reproducible. Pin versions in a lock file (<code>uv lock</code>, <code>pip-tools</code>, Poetry).</p>`],
        ["B", `What does Docker give you when deploying a model?`, `<p>A reproducible image containing the OS libraries, Python, dependencies and model artifact, so it runs the same on a laptop, CI and production, and scales on orchestrators like Kubernetes or ECS.</p>`],
        ["S", `Design a production ML inference service. What do you consider?`, `<ul><li>Serving: FastAPI/gRPC, model loaded once at startup, async I/O, batching for GPU throughput.</li><li>Validation of inputs (Pydantic), versioned model artifacts in a registry.</li><li>Scaling: horizontal autoscaling, resource limits, caching of repeated predictions.</li><li>Rollouts: shadow, canary, A/B; instant rollback.</li><li>Observability: latency/error metrics, input/output logging, drift monitoring, alerts.</li><li>Security: auth, rate limiting, secrets in a vault.</li></ul>`],
        ["S", `What is training/serving skew and how do you prevent it?`, `<p>The model sees features computed differently in production than in training (different code, timing, defaults), so quality drops silently. Prevent with one shared feature-transformation code path (pipelines saved with the model or a feature store), logging served features and comparing distributions to training data, and point-in-time correct training data.</p>`],
        ["S", `How do you make ML experiments reproducible?`, `<p>Version code (git), data (DVC/lakeFS or immutable snapshots), and environment (lock files, Docker); fix random seeds; track params, metrics and artifacts in MLflow/W&amp;B; record the exact data split; and automate training in CI so any model in the registry can be rebuilt from its commit.</p>`],
        ["S", `Tell me how you'd prioritise work as a senior engineer on an ML team.`, `<p>Start from the business metric and the biggest risk: a reliable baseline and evaluation first, then data quality, then model improvements. Ship small, measurable increments, invest in tooling that removes repeated toil (pipelines, monitoring), write design docs for big decisions, and mentor others. Interviewers look for trade-off reasoning, ownership of production outcomes, and clear communication.</p>`]
    ]
};
