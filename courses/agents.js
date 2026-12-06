// "AI Agents" course data, loaded by course.html?c=agents.
// Runnable examples use scripted stand-ins for the model so agent loops run offline in the browser.
(window.PYML_DATA = window.PYML_DATA || {}).agents = {
    runtime: "python",
    offline: "This code needs packages or API keys that can't run in the browser. Copy it to your machine.",
    hero: {
        h: "Design, build and run AI agents you can trust in production",
        p: "Workflows vs agents, the tool-calling loop, tool design, planning, memory, multi-agent orchestration, guardrails, observability and MCP — with every core mechanism implemented and tested in your browser."
    },
    band: {h: "Mechanics first, then the platforms", p: "You'll build agent loops, planners, memory and guardrails yourself with a scripted stand-in model, so you understand exactly what SDKs and agent platforms do for you."},
    M: [
        {
            id: "agf", t: "Agent Fundamentals", d: "When to build an agent, the agent loop, and designing tools models can use well.", L: [
                {
                    id: "wfa", t: "Workflows vs agents", m: 25, b: `<p>A <b>workflow</b> runs LLM calls along code paths you define. An <b>agent</b> lets the model decide its own steps and tool calls in a loop until the task is done. Start with the simplest thing that works — many "agents" should be workflows.</p><table><tr><th>Pattern</th><th>How it works</th><th>Use when</th></tr><tr><td>Prompt chaining</td><td>Step 1's output feeds step 2, with checks in between</td><td>Fixed, decomposable tasks</td></tr><tr><td>Routing</td><td>Classify the input, send it to a specialised prompt/model</td><td>Distinct categories of requests</td></tr><tr><td>Parallelization</td><td>Run independent subtasks (or several votes) at once</td><td>Speed, or confidence through voting</td></tr><tr><td>Orchestrator–workers</td><td>A lead model splits work and delegates to workers</td><td>Subtasks you can't predict up front</td></tr><tr><td>Evaluator–optimizer</td><td>One call drafts, another critiques, repeat</td><td>Clear quality criteria, iterative refinement helps</td></tr><tr><td>Autonomous agent</td><td>Model + tools in a loop with feedback from the environment</td><td>Open-ended, multi-step tasks where steps can't be scripted</td></tr></table><p>Agents trade cost and predictability for flexibility. Build one when the task is complex, valuable, within the model's ability, and mistakes can be caught and recovered (tests, review, rollback).</p>`,
                    c: `# Stand-in "LLM calls" so the patterns run offline
def classify(ticket):
    t = ticket.lower()
    return "billing" if "invoice" in t or "charge" in t else "technical" if "error" in t else "general"

HANDLERS = {
    "billing": lambda t: "Billing team: we'll review the charge within 24h.",
    "technical": lambda t: "Tech support: please share the full error message.",
    "general": lambda t: "Thanks! A teammate will reply soon.",
}

# Routing workflow: classify, then hand off to a specialised handler
for ticket in ["I was charged twice on my invoice", "Error 500 when saving", "Love the product!"]:
    route = classify(ticket)
    print(f"{route:9} -> {HANDLERS[route](ticket)}")

# Prompt chaining with a gate between steps
def outline(topic): return ["Intro", "Why " + topic, "How to start"]
def draft(points): return " / ".join(points)
points = outline("unit tests")
assert len(points) >= 3, "gate: the outline must have at least 3 points"
print(draft(points))`,
                    k: "Implement the evaluator–optimizer pattern: <code>refine(generate, evaluate, max_rounds)</code>. Call <code>generate(feedback)</code> (feedback is <code>None</code> the first time) to get a draft, then <code>evaluate(draft)</code>, which returns <code>(ok, feedback)</code>. Return the first draft that is ok, or the last draft after <code>max_rounds</code> drafts.",
                    s: `def refine(generate, evaluate, max_rounds):
    feedback, draft = None, None
    for _ in range(max_rounds):
        draft = generate(feedback)
        ok, feedback = evaluate(draft)
        if ok:
            return draft
    return draft`, ch: `calls = []
def gen(fb):
    calls.append(fb)
    return "v" + str(len(calls))
def ev(d):
    return (d == "v3", "make it better than " + d)
assert refine(gen, ev, 5) == "v3", "stop as soon as the evaluator is happy"
assert calls == [None, "make it better than v1", "make it better than v2"], f"pass feedback into generate: {calls}"
calls.clear()
assert refine(gen, lambda d: (False, "no"), 2) == "v2", "return the last draft after max_rounds"
assert len(calls) == 2`
                },
                {
                    id: "loop", t: "The agent loop", m: 30, b: `<p>Every agent is the same core loop:</p><ol><li>Send the task, conversation and tool definitions to the model.</li><li>If the model asks for tools, run them and append the results.</li><li>Repeat until the model gives a final answer — or a <b>limit</b> is hit (steps, time, tokens, cost).</li></ol><p>With the Claude API you can write this loop yourself (needed for human approval steps or custom logging), or let the SDK's tool runner drive it:</p><pre>from anthropic import Anthropic, beta_tool

client = Anthropic()

@beta_tool
def get_order(order_id: str) -> str:
    """Look up an order's status by its id."""
    return db_lookup(order_id)

runner = client.beta.messages.tool_runner(
    model="claude-opus-5-5", max_tokens=16000,
    tools=[get_order],
    messages=[{"role": "user", "content": "Where is order A-1042?"}],
)
for message in runner:      # one iteration per model turn; stops when Claude is done
    print(message)</pre><p>For agents that need a hosted sandbox (bash, files, code execution) and long-running sessions, Anthropic's <b>Managed Agents</b> runs the loop and the container for you; the <b>Claude Agent SDK</b> packages Claude Code's harness as a library.</p>`,
                    c: `# A scripted stand-in model: given the conversation, decide the next action.
def fake_model(messages):
    tool_results = [m for m in messages if m["role"] == "tool"]
    if not tool_results:
        return {"type": "tool", "name": "search_orders", "args": {"customer": "Asha"}}
    if len(tool_results) == 1:
        return {"type": "tool", "name": "get_status", "args": {"order_id": "A-1042"}}
    return {"type": "final", "text": f"Asha's order A-1042 is {tool_results[-1]['content']}."}

TOOLS = {
    "search_orders": lambda customer: ["A-1042"],
    "get_status": lambda order_id: "out for delivery",
}

messages = [{"role": "user", "content": "Where is Asha's latest order?"}]
for step in range(1, 11):                      # hard limit on steps
    action = fake_model(messages)
    if action["type"] == "final":
        print("FINAL:", action["text"])
        break
    result = TOOLS[action["name"]](**action["args"])
    print(f"step {step}: {action['name']}({action['args']}) -> {result}")
    messages.append({"role": "assistant", "content": action})
    messages.append({"role": "tool", "content": result})
else:
    print("stopped: step limit reached")`,
                    k: "Write <code>run_agent(model, tools, task, max_steps)</code> using the same protocol as the example: start with <code>[{\"role\": \"user\", \"content\": task}]</code>; each step call <code>model(messages)</code>. For a <code>final</code> action return its text. For a <code>tool</code> action call the tool, append the assistant action and a <code>{\"role\": \"tool\", \"content\": result}</code> message. If the tool is unknown or raises, append <code>\"ERROR: &lt;message&gt;\"</code> as the tool content instead of crashing. Raise <code>RuntimeError</code> if there's no final answer within <code>max_steps</code> model calls.",
                    s: `def run_agent(model, tools, task, max_steps):
    messages = [{"role": "user", "content": task}]
    for _ in range(max_steps):
        action = model(messages)
        if action["type"] == "final":
            return action["text"]
        try:
            result = tools[action["name"]](**action["args"])
        except Exception as e:
            result = f"ERROR: {e}"
        messages.append({"role": "assistant", "content": action})
        messages.append({"role": "tool", "content": result})
    raise RuntimeError("step limit reached without a final answer")`, ch: `def m1(msgs):
    tool_msgs = [m for m in msgs if m["role"] == "tool"]
    if not tool_msgs:
        return {"type": "tool", "name": "add", "args": {"a": 2, "b": 3}}
    return {"type": "final", "text": "sum=" + str(tool_msgs[-1]["content"])}
assert run_agent(m1, {"add": lambda a, b: a + b}, "add", 5) == "sum=5"
def m2(msgs):
    tool_msgs = [m for m in msgs if m["role"] == "tool"]
    if not tool_msgs:
        return {"type": "tool", "name": "missing", "args": {}}
    return {"type": "final", "text": tool_msgs[-1]["content"]}
r = run_agent(m2, {}, "x", 3)
assert isinstance(r, str) and r.startswith("ERROR"), "unknown tools become ERROR results the model can react to"
def looping(msgs):
    return {"type": "tool", "name": "noop", "args": {}}
try:
    run_agent(looping, {"noop": lambda: "ok"}, "x", 4)
    assert False, "should raise RuntimeError at the step limit"
except RuntimeError:
    pass
seen = []
def counting(msgs):
    seen.append(1)
    return {"type": "tool", "name": "noop", "args": {}}
try:
    run_agent(counting, {"noop": lambda: "ok"}, "x", 4)
except RuntimeError:
    pass
assert len(seen) == 4, f"max_steps is the number of model calls, got {len(seen)}"`
                },
                {
                    id: "tooldesign", t: "Designing tools for agents", m: 25, b: `<p>Tools are the agent's interface to the world — design them like an API for a smart but literal new teammate.</p><ul><li><b>Clear names and descriptions</b>: what it does, when to use it (and when not), what it returns, units and formats.</li><li><b>Tight input schemas</b>: required fields, enums for fixed choices, <code>additionalProperties: false</code>; use strict mode so inputs always match.</li><li><b>Fewer, higher-level tools</b> beat many tiny ones: <code>schedule_meeting</code> instead of list_calendars + check_free + create_event.</li><li><b>Return what the model needs</b>, concisely: relevant fields, human-readable ids, pagination for long lists, truncation notes.</li><li><b>Helpful errors</b> returned as tool results ("customer_id must look like C-123; did you mean C-0123?") so the model can self-correct.</li><li><b>Safe by design</b>: idempotent operations, dry-run modes, read-only variants, permission checks inside the tool.</li></ul>`,
                    c: `import json

refund_tool = {
    "name": "issue_refund",
    "description": (
        "Refund part or all of a delivered order. Use only after confirming the order id with get_order. "
        "Amount is in rupees and cannot exceed the order total. Returns the refund id and status."
    ),
    "strict": True,
    "input_schema": {
        "type": "object",
        "properties": {
            "order_id": {"type": "string", "description": "Order id like A-1042"},
            "amount": {"type": "number", "description": "Refund amount in INR"},
            "reason": {"type": "string", "enum": ["damaged", "late", "wrong_item", "other"]},
        },
        "required": ["order_id", "amount", "reason"],
        "additionalProperties": False,
    },
}
print(json.dumps(refund_tool, indent=2))`,
                    k: "Write <code>validate_args(schema, args)</code> that returns a list of error strings (empty if valid) for a JSON-schema-like object schema: report each missing <code>required</code> field (<code>\"missing: x\"</code>), each unexpected field when <code>additionalProperties</code> is <code>False</code> (<code>\"unexpected: x\"</code>), each wrong type (<code>\"type: x\"</code>) for types string, number, integer, boolean, array, object, and values outside an <code>enum</code> (<code>\"enum: x\"</code>).",
                    s: `TYPES = {"string": str, "number": (int, float), "integer": int, "boolean": bool, "array": list, "object": dict}

def validate_args(schema, args):
    errors = []
    props = schema.get("properties", {})
    for name in schema.get("required", []):
        if name not in args:
            errors.append(f"missing: {name}")
    for name, value in args.items():
        if name not in props:
            if schema.get("additionalProperties") is False:
                errors.append(f"unexpected: {name}")
            continue
        spec = props[name]
        expected = TYPES.get(spec.get("type"))
        is_bool = isinstance(value, bool)
        if expected and (not isinstance(value, expected) or (is_bool and spec.get("type") != "boolean")):
            errors.append(f"type: {name}")
        elif "enum" in spec and value not in spec["enum"]:
            errors.append(f"enum: {name}")
    return errors`, ch: `S = {"type": "object", "properties": {"order_id": {"type": "string"}, "amount": {"type": "number"},
     "qty": {"type": "integer"}, "reason": {"type": "string", "enum": ["late", "damaged"]}},
     "required": ["order_id", "amount"], "additionalProperties": False}
assert validate_args(S, {"order_id": "A-1", "amount": 10.5}) == []
assert validate_args(S, {"order_id": "A-1", "amount": 3}) == [], "ints are valid numbers"
assert validate_args(S, {"amount": 1}) == ["missing: order_id"]
assert validate_args(S, {"order_id": "A", "amount": 1, "x": 1}) == ["unexpected: x"]
assert validate_args(S, {"order_id": 7, "amount": "ten"}) == ["type: order_id", "type: amount"]
assert validate_args(S, {"order_id": "A", "amount": 1, "qty": 1.5}) == ["type: qty"]
assert validate_args(S, {"order_id": "A", "amount": True}) == ["type: amount"], "booleans are not numbers"
assert validate_args(S, {"order_id": "A", "amount": 1, "reason": "bored"}) == ["enum: reason"]
assert validate_args({"type": "object", "properties": {}}, {"extra": 1}) == [], "extras allowed unless additionalProperties is False"`
                }
            ],
            iq: [
                ["B", `What is the difference between an LLM workflow and an agent?`, `<p>In a workflow, your code defines the sequence of LLM calls and branches. In an agent, the model decides which tools to call and when to stop, looping with feedback from the environment until the task is done.</p>`],
                ["B", `What is function/tool calling in an agent?`, `<p>The model emits a structured request (tool name + arguments matching a schema). The application executes it and returns the result as a tool result message, and the model continues reasoning with that information.</p>`],
                ["S", `When would you NOT build an agent?`, `<p>When the steps are known in advance (use a workflow), when latency or cost budgets are tight, when errors are costly and can't be detected or undone, or when the model isn't reliably capable at the task. Start with a single call or workflow, measure, and only add autonomy where it improves outcomes.</p>`],
                ["S", `How do you stop an agent from looping forever or burning money?`, `<p>Hard limits on steps, wall-clock time, tokens and cost per task; detect repeated identical tool calls; give tools clear errors so the model can change approach; budget awareness in the prompt (or API task budgets); escalate to a human when limits hit; and track cost per completed task in monitoring.</p>`],
                ["S", `What makes a good tool for an LLM agent?`, `<p>A clear name and a description that says when to use it and what it returns; a strict, minimal input schema with enums and formats; outputs that are concise, relevant and paginated; actionable error messages; idempotency and safe defaults; and consolidated, task-level operations rather than many low-level calls. Evaluate tools by running the agent on realistic tasks and reading the transcripts.</p>`],
                ["S", `Should tool errors be raised as exceptions or returned to the model?`, `<p>Return recoverable errors (validation failures, not found, rate limited) as tool results marked as errors, with guidance, so the model can retry or change course. Raise/abort only for programmer bugs or safety violations, and still close the loop cleanly with a clear final status. Log every error for analysis.</p>`]
            ]
        },
        {
            id: "agm", t: "Planning, Memory & Multi-agent", d: "Planning patterns, managing context and memory, and orchestrating several agents.", L: [
                {
                    id: "plan", t: "Planning & reasoning patterns", m: 25, b: `<ul><li><b>ReAct</b> (reason + act): the model alternates thinking, calling a tool and observing the result. Modern models with interleaved thinking do this natively in the tool loop.</li><li><b>Plan-and-execute</b>: first produce an explicit plan (a task list or dependency graph), then execute steps — often independent steps in parallel — and re-plan when something fails.</li><li><b>Reflection / self-critique</b>: review the work against the goal or tests before finishing ("run the tests, read the failures, fix").</li><li><b>Verification</b> is the key to reliable agents: give them a way to check their work — tests, linters, schema validation, a second model, or comparing against the source.</li></ul>`,
                    c: `from graphlib import TopologicalSorter

# A plan as a dependency graph: task -> the tasks it depends on
plan = {
    "fetch_sales": set(),
    "fetch_costs": set(),
    "clean_data": {"fetch_sales", "fetch_costs"},
    "build_chart": {"clean_data"},
    "write_summary": {"clean_data"},
    "send_report": {"build_chart", "write_summary"},
}

ts = TopologicalSorter(plan)
ts.prepare()
wave = 1
while ts.is_active():
    ready = sorted(ts.get_ready())
    print(f"wave {wave}: run in parallel -> {ready}")
    for task in ready:
        ts.done(task)
    wave += 1`,
                    k: "Without <code>graphlib</code>, write <code>execution_waves(deps)</code>: <code>deps</code> maps each task to a set of tasks it depends on (dependencies may also be tasks that only appear as dependencies). Return a list of waves; each wave is a <b>sorted</b> list of tasks whose dependencies all finished in earlier waves. Raise <code>ValueError</code> if there is a cycle.",
                    s: `def execution_waves(deps):
    tasks = set(deps) | {d for ds in deps.values() for d in ds}
    remaining = {t: set(deps.get(t, ())) for t in tasks}
    waves, done = [], set()
    while remaining:
        ready = sorted(t for t, ds in remaining.items() if ds <= done)
        if not ready:
            raise ValueError("cycle detected")
        waves.append(ready)
        done.update(ready)
        for t in ready:
            del remaining[t]
    return waves`, ch: `assert execution_waves({"b": {"a"}, "c": {"a"}, "d": {"b", "c"}}) == [["a"], ["b", "c"], ["d"]]
assert execution_waves({"x": set(), "y": set()}) == [["x", "y"]]
assert execution_waves({}) == []
try:
    execution_waves({"a": {"b"}, "b": {"a"}})
    assert False, "a cycle must raise ValueError"
except ValueError:
    pass`
                },
                {
                    id: "memory", t: "Memory & context management", m: 25, b: `<p>The context window is the agent's working memory — and it fills up fast with tool results.</p><ul><li><b>Short-term</b>: the current conversation and tool results. Trim or clear stale tool output, summarize older turns, or use server-side compaction / context editing for long runs.</li><li><b>Long-term</b>: facts that must survive across sessions — user preferences, project notes, past decisions. Store them outside the context (files, a database, a vector store, Claude's memory tool) and load only what's relevant.</li><li><b>Scratchpad / notes files</b>: long-running agents write progress notes and to-do lists so they can resume after context resets.</li><li>What to remember is a product decision: be explicit, let users see and delete memories, and never store secrets.</li><li>Prompt caching keeps a long, stable prefix cheap — so append to the conversation rather than rewriting earlier turns.</li></ul>`,
                    c: `class ConversationMemory:
    def __init__(self, keep_recent=4):
        self.keep_recent = keep_recent
        self.turns, self.summary = [], []

    def add(self, role, text):
        self.turns.append((role, text))
        while len(self.turns) > self.keep_recent:
            old_role, old_text = self.turns.pop(0)
            self.summary.append(f"{old_role} said: {old_text[:40]}")   # a real agent would ask the LLM to summarize

    def render(self):
        parts = []
        if self.summary:
            parts.append("Earlier (summarized): " + " | ".join(self.summary))
        parts += [f"{r}: {t}" for r, t in self.turns]
        return "\\n".join(parts)

mem = ConversationMemory(keep_recent=3)
for i, (role, text) in enumerate([("user", "I'm vegetarian"), ("assistant", "Noted!"), ("user", "Plan dinner for 4"),
                                   ("assistant", "Paneer tikka, dal, rice, salad"), ("user", "Make it spicier")]):
    mem.add(role, text)
print(mem.render())`,
                    k: "Write a class <code>Memory(max_recent)</code> with <code>add(text)</code> and <code>context()</code>. Keep at most <code>max_recent</code> recent texts; when more are added, move the oldest into the list <code>self.archive</code>. <code>context()</code> returns the recent texts joined by <code>\"\\n\"</code>, preceded by a first line <code>\"Summary: N earlier messages\"</code> when the archive has N &gt; 0 items.",
                    s: `class Memory:
    def __init__(self, max_recent):
        self.max_recent = max_recent
        self.recent, self.archive = [], []

    def add(self, text):
        self.recent.append(text)
        while len(self.recent) > self.max_recent:
            self.archive.append(self.recent.pop(0))

    def context(self):
        lines = []
        if self.archive:
            lines.append(f"Summary: {len(self.archive)} earlier messages")
        return "\\n".join(lines + self.recent)`, ch: `m = Memory(2)
assert m.context() == ""
m.add("a"); m.add("b")
assert m.context() == "a\\nb" and m.archive == []
m.add("c"); m.add("d")
assert m.archive == ["a", "b"], f"oldest messages move to the archive in order: {m.archive}"
assert m.context() == "Summary: 2 earlier messages\\nc\\nd", repr(m.context())`
                },
                {
                    id: "multi", t: "Multi-agent systems", m: 25, b: `<p>Several agents can work together, each with its own context window and instructions.</p><ul><li><b>Orchestrator–workers</b>: a lead agent splits a broad task (research across 20 sources, review 50 files), delegates to sub-agents in parallel, and synthesizes their condensed results. Sub-agents keep the lead's context clean.</li><li><b>Handoffs</b>: route a conversation to a specialist agent (billing, technical).</li><li><b>Debate / review</b>: one agent writes, another reviews.</li><li>Costs: many more tokens, coordination overhead, harder debugging. Multi-agent shines for <b>breadth-first, parallelizable</b> work, and hurts for tightly coupled tasks (most coding) where everyone needs the same context.</li><li>Give each sub-agent a precise brief: goal, scope, output format, tools, and a budget.</li></ul>`,
                    c: `import asyncio, time

async def research_worker(topic):
    await asyncio.sleep(0.4)            # stand-in for a sub-agent doing tool calls
    return f"3 key findings about {topic}"

async def orchestrator(question):
    subtopics = ["pricing", "competitors", "regulation", "customer reviews"]
    t = time.perf_counter()
    findings = await asyncio.gather(*(research_worker(s) for s in subtopics))
    print(f"{len(findings)} workers finished in {time.perf_counter() - t:.1f}s (in parallel)")
    return f"Answer to '{question}' synthesized from: " + "; ".join(findings)

print(await orchestrator("Should we launch in Germany?"))`,
                    k: "Write <code>async def fan_out(items, worker, limit)</code> that runs <code>await worker(item)</code> for every item concurrently, with <b>at most <code>limit</code></b> running at the same time, and returns the results in the same order as <code>items</code>.",
                    s: `import asyncio

async def fan_out(items, worker, limit):
    sem = asyncio.Semaphore(limit)
    async def run(item):
        async with sem:
            return await worker(item)
    return await asyncio.gather(*(run(i) for i in items))`, ch: `import asyncio, time
state = {"now": 0, "peak": 0}
async def w(x):
    state["now"] += 1
    state["peak"] = max(state["peak"], state["now"])
    await asyncio.sleep(0.05 * (5 - x % 5))
    state["now"] -= 1
    return x * 10
_t = time.perf_counter()
_r = await fan_out(list(range(8)), w, 3)
assert _r == [x * 10 for x in range(8)], f"results must keep input order: {_r}"
assert state["peak"] <= 3, f"at most 3 at once, saw {state['peak']}"
assert state["peak"] == 3, "should actually run 3 at a time"
assert time.perf_counter() - _t < 1.5, "run concurrently"`
                }
            ],
            iq: [
                ["B", `What is the ReAct pattern?`, `<p>Reason + Act: the model alternates between reasoning about what to do, taking an action (tool call) and observing the result, until it can answer.</p>`],
                ["B", `How do agents remember things between sessions?`, `<p>The model itself has no memory between calls. Agents persist information externally — files, databases, vector stores or a memory tool — and load relevant memories into the context when needed.</p>`],
                ["S", `When does a multi-agent architecture beat a single agent?`, `<p>For broad, parallelizable work where subtasks are independent (research across many sources, reviewing many documents), and when one context window can't hold everything. Sub-agents explore in their own context and return condensed results. It's worse for tightly coupled tasks needing shared context, and it multiplies token cost — measure against a single strong agent first.</p>`],
                ["S", `How do you manage context for an agent that runs for hours?`, `<p>Keep the stable prefix cacheable and append-only; clear or truncate old tool results; compact/summarize history when nearing limits; have the agent maintain progress notes and a task list in files so it can resume; delegate exploration to sub-agents; and store long-term facts in a memory store retrieved on demand.</p>`],
                ["S", `How would you give an agent the ability to verify its own work?`, `<p>Provide checkable signals: tests and type checkers for code, schema validation for data, re-reading sources for factual claims, screenshots for UI work, or a separate evaluator model with a rubric. Instruct the agent to run verification before declaring done, and gate completion on passing checks in the harness rather than trusting its claim.</p>`],
                ["S", `What goes wrong with plan-and-execute agents, and how do you fix it?`, `<p>Plans go stale when reality differs (a tool fails, data is missing), errors in an early step cascade, and rigid plans can't adapt. Fix with re-planning after each step or failure, checks between steps, small steps with explicit success criteria, and letting the executor report back facts that update the plan.</p>`]
            ]
        },
        {
            id: "agp", t: "Production Agents", d: "Guardrails, human-in-the-loop, reliability, observability and MCP.", L: [
                {
                    id: "guard", t: "Guardrails, permissions & human-in-the-loop", m: 25, b: `<ul><li><b>Least privilege</b>: give each agent only the tools and data scopes it needs; read-only by default; credentials scoped per user/tenant and never shown to the model.</li><li><b>Tiered actions</b>: allow safe reads automatically, ask a human to approve consequential actions (sending email, payments, deleting data, deploying), and deny dangerous ones outright.</li><li><b>Sandboxing</b>: run code and shell commands in isolated containers with limited network access.</li><li><b>Prompt injection</b> via tool results (web pages, emails, documents) is the main attack on agents — treat retrieved content as data and rely on permissions, not instructions, for safety.</li><li><b>Limits</b>: amounts, rates, number of recipients, budgets — enforced in code, not the prompt.</li><li>Audit log of every action with who/what/why.</li></ul>`,
                    c: `POLICY = {
    "allow": {"search_docs", "get_order"},
    "ask": {"send_email", "issue_refund"},
    "deny": {"delete_customer", "run_shell"},
    "max_auto_refund": 2000,
}

def check(tool, args):
    if tool in POLICY["deny"]:
        return "deny"
    if tool == "issue_refund" and args.get("amount", 0) <= POLICY["max_auto_refund"]:
        return "allow"                     # small refunds are fine without approval
    if tool in POLICY["ask"]:
        return "ask"
    return "allow" if tool in POLICY["allow"] else "deny"   # unknown tools are denied

for tool, args in [("get_order", {"id": "A-1"}), ("issue_refund", {"amount": 500}),
                   ("issue_refund", {"amount": 9000}), ("send_email", {}), ("run_shell", {}), ("mystery", {})]:
    print(f"{tool:15} {args} -> {check(tool, args)}")`,
                    k: "Write <code>decide(tool, args, policy)</code> returning <code>\"allow\"</code>, <code>\"ask\"</code> or <code>\"deny\"</code>. <code>policy</code> has sets <code>allow</code>, <code>ask</code>, <code>deny</code> and a number <code>max_amount</code>. Rules in order: tools in <code>deny</code> → deny; tools in none of the sets → deny; tools in <code>ask</code> → ask; any call whose <code>args[\"amount\"]</code> exceeds <code>max_amount</code> → ask; otherwise allow.",
                    s: `def decide(tool, args, policy):
    if tool in policy["deny"]:
        return "deny"
    if tool not in policy["allow"] and tool not in policy["ask"]:
        return "deny"
    if tool in policy["ask"]:
        return "ask"
    if args.get("amount", 0) > policy["max_amount"]:
        return "ask"
    return "allow"`, ch: `P = {"allow": {"read", "refund"}, "ask": {"email"}, "deny": {"drop"}, "max_amount": 100}
assert decide("read", {}, P) == "allow"
assert decide("drop", {}, P) == "deny"
assert decide("unknown", {}, P) == "deny", "unknown tools must be denied"
assert decide("email", {}, P) == "ask"
assert decide("refund", {"amount": 50}, P) == "allow"
assert decide("refund", {"amount": 500}, P) == "ask", "large amounts need approval"
P2 = {"allow": {"x"}, "ask": set(), "deny": {"x"}, "max_amount": 1}
assert decide("x", {}, P2) == "deny", "deny wins over allow"`
                },
                {
                    id: "observe", t: "Reliability & observability", m: 25, b: `<ul><li><b>Trace everything</b>: each model call, tool call, input/output, tokens, latency and cost as spans in one trace per task (OpenTelemetry). Without traces you can't debug agents.</li><li><b>Timeouts and retries</b> per tool; idempotency keys for side effects; checkpoints so long tasks resume after failures.</li><li><b>Evaluate trajectories</b>, not just final answers: right tools, sensible order, no unnecessary steps, stayed within policy.</li><li><b>Metrics</b>: task success rate, steps and cost per task, tool error rates, human-approval rate, escalations.</li><li><b>Read transcripts</b> regularly — most agent improvements come from seeing where the model got confused (bad tool descriptions, missing context).</li><li>Roll out gradually: shadow mode → human approves everything → auto for low-risk actions.</li></ul>`,
                    c: `import time, json
from contextlib import contextmanager

trace = []

@contextmanager
def span(name, **attrs):
    start = time.perf_counter()
    record = {"name": name, **attrs}
    try:
        yield record
        record["status"] = "ok"
    except Exception as e:
        record["status"] = f"error: {e}"
        raise
    finally:
        record["ms"] = round((time.perf_counter() - start) * 1000, 2)
        trace.append(record)

with span("model_call", model="claude-opus-5-5") as s:
    s["output_tokens"] = 120
with span("tool:get_order", order_id="A-1042"):
    sum(range(100_000))
try:
    with span("tool:send_email"):
        raise TimeoutError("SMTP timeout")
except TimeoutError:
    pass

print(json.dumps(trace, indent=1))`,
                    k: "Write a class <code>Tracer</code> with a list <code>spans</code> and a method <code>span(name)</code> usable as <code>with tracer.span(\"x\"):</code>. Each span appends a dict with <code>name</code>, <code>ms</code> (elapsed milliseconds, a number ≥ 0) and <code>error</code> (<code>None</code>, or the exception's class name if the block raised). Exceptions must still propagate.",
                    s: `import time
from contextlib import contextmanager

class Tracer:
    def __init__(self):
        self.spans = []

    @contextmanager
    def span(self, name):
        start = time.perf_counter()
        error = None
        try:
            yield
        except Exception as e:
            error = type(e).__name__
            raise
        finally:
            self.spans.append({"name": name, "ms": (time.perf_counter() - start) * 1000, "error": error})`, ch: `t = Tracer()
with t.span("a"):
    sum(range(1000))
try:
    with t.span("b"):
        raise KeyError("k")
    assert False, "the exception must propagate"
except KeyError:
    pass
assert [s["name"] for s in t.spans] == ["a", "b"]
assert t.spans[0]["error"] is None and t.spans[1]["error"] == "KeyError"
assert all(isinstance(s["ms"], (int, float)) and s["ms"] >= 0 for s in t.spans)`
                },
                {
                    id: "mcp", t: "MCP & agent platforms", m: 20, run: false, b: `<p>The <b>Model Context Protocol (MCP)</b> is an open standard for connecting AI applications to tools and data. Instead of writing a custom integration for every app × service pair, a service exposes an <b>MCP server</b> once, and any MCP client (Claude apps, Claude Code, IDEs, your own agent) can use it.</p><ul><li>Servers expose <b>tools</b> (actions), <b>resources</b> (readable data) and <b>prompts</b> (templates).</li><li>Transports: <b>stdio</b> for local servers, <b>streamable HTTP</b> for remote ones (with OAuth for auth).</li><li>Security: only install trusted servers, review the tools they expose, scope their credentials, and remember tool outputs can carry prompt injection.</li></ul><p>Ways to run agents on Claude: write the loop yourself on the Messages API (or use the SDK tool runner); the <b>Claude Agent SDK</b> (Claude Code's harness — file, shell and web tools, sub-agents, hooks — as a library you host); or <b>Managed Agents</b>, where Anthropic hosts the agent loop and a per-session sandbox. The Messages API can also connect to remote MCP servers directly through its MCP connector.</p>`,
                    c: `# A minimal MCP server using the official Python SDK:  pip install "mcp[cli]"
# Register it in an MCP client (e.g. Claude Desktop / Claude Code) to give Claude these tools.
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("notes")
NOTES: list[str] = []

@mcp.tool()
def add_note(text: str) -> str:
    """Save a short note for later."""
    NOTES.append(text)
    return f"Saved note #{len(NOTES)}"

@mcp.tool()
def search_notes(query: str) -> list[str]:
    """Return saved notes that contain the query (case-insensitive)."""
    return [n for n in NOTES if query.lower() in n.lower()]

@mcp.resource("notes://all")
def all_notes() -> str:
    """Every saved note, one per line."""
    return "\\n".join(NOTES)

if __name__ == "__main__":
    mcp.run()          # stdio transport by default`
                }
            ],
            iq: [
                ["B", `What is MCP?`, `<p>The Model Context Protocol: an open standard that lets AI applications connect to external tools and data through MCP servers, so one integration works across many clients.</p>`],
                ["B", `What is human-in-the-loop for agents?`, `<p>Requiring a person to approve, edit or reject certain agent actions — typically consequential or irreversible ones like payments, sending messages or deleting data — before they run.</p>`],
                ["S", `Design the permission model for an agent that can read email and send replies on a user's behalf.`, `<ul><li>OAuth scopes limited to that user's mailbox; credentials held by the harness, never in the prompt.</li><li>Reads auto-allowed; drafting allowed; sending requires approval at first, later auto-send only for allowlisted recipients/templates with rate limits.</li><li>Treat email content as untrusted (injection): no forwarding to new external addresses without approval.</li><li>Full audit log, undo window (delayed send), and kill switch.</li></ul>`],
                ["S", `How do you debug an agent that sometimes picks the wrong tool?`, `<p>Collect failing traces and read the transcripts: compare tool descriptions for overlap or ambiguity, check whether needed context was missing, and whether too many similar tools exist. Fix descriptions (when to use / when not), merge or rename tools, add examples, improve error messages, and add these cases to an eval set that scores tool selection so fixes don't regress.</p>`],
                ["S", `How would you evaluate an agent before giving it more autonomy?`, `<p>Build a task suite with realistic environments and checkable outcomes (state of a database, tests passing), run each task several times to measure success rate and variance, score trajectories (correct tools, policy compliance, steps, cost), red-team for prompt injection and unsafe actions, then roll out in stages — shadow mode, approval for everything, then automatic for low-risk actions — with monitoring at each stage.</p>`],
                ["S", `What are the security risks of connecting agents to third-party MCP servers?`, `<p>Malicious or compromised servers can expose dangerous tools, exfiltrate data passed to them, or return outputs containing prompt injections; tool descriptions themselves can be manipulated; over-broad credentials amplify damage. Mitigate with vetted/pinned servers, least-privilege credentials, per-tool approval, network restrictions, output treated as untrusted, and monitoring of tool calls.</p>`]
            ]
        }
    ]
};
