---
title: "Teach a Local Coding Agent Its Limits with AGENTS.md"
description: "Five standing rules that help a coding agent work well on a PC with no memory to spare."
pillar: prompt
cover_alt: "Illustration of a small robot following a checklist beside a graphics card"
---

# Teach a Local Coding Agent Its Limits with AGENTS.md

My coding agent runs on the same PC it works on, and the AI model behind it uses nearly all of the memory. The agent doesn't know that unless I tell it. These are the five rules I give it, and most of them are good habits for any coding agent.

This is part 3 of 3. Part 1 covers [setting up Strata and OpenCode]({{ '/2026/11/13/strata-opencode.html' | relative_url }}), and part 2 explains [where all the memory goes]({{ '/2026/11/13/strata-memory.html' | relative_url }}).

## What you need

- **A coding agent that reads `AGENTS.md`.** I use [OpenCode](https://opencode.ai/).
- **Git**, so that every change can be undone.

## How it works

`AGENTS.md` is a plain text file of standing instructions. OpenCode reads the one in `~/.config/opencode/` at the start of every session, so the rules apply to all your projects without you repeating them.

## Rule 1: Keep notes in files

A long session gets summarised to save space, and a new session starts with no memory at all. So the agent writes down what matters:

| File | What it holds |
| --- | --- |
| `AGENTS.md` | The rules |
| `PLAN.md` | What we are building |
| `PROGRESS.md` | Where things stand |
| `DECISIONS.md` | What was decided, and why |

A new session can read these and carry on where the last one stopped.

## Rule 2: Don't run anything heavy

The rule in my file reads: "Do not run the test suite or any memory-heavy command."

The agent writes the code and runs only light checks, such as `py_compile`, linting and type checks. Then it stops and hands over to me. I unload the model, run the tests and load it again.

## Rule 3: Log everything

The agent can't watch my tests run, so the results have to be in a file it can read. Every project must:

- use Python's `logging` module and write to `logs/latest.log`;
- mark each test case `[PASS]` or `[FAIL]`;
- end with `RESULT: PASS` or `RESULT: FAIL`.

When I say "the run finished", the agent opens the log and works out what happened. If the log doesn't explain a failure, the first fix is to add more logging.

## Rule 4: One step at a time

- **Commit each stage before testing it**, so we know exactly which version was tested.
- **Record the last version that worked** in `PROGRESS.md`, and tag it in Git.
- **Undo with `git revert`**, which keeps the history intact.
- **Stop after two failed fixes in a row** and suggest going back. A local model going round in circles wastes a lot of time.

## Rule 5: Keep each project separate

Each project gets its own virtual environment, managed with [uv](https://docs.astral.sh/uv/). The agent never installs packages for the whole system. Projects stay easy to rebuild, and surprise installs don't eat up disk space or memory.

## The result

The agent now stays within what my PC can handle, and a session can end at any point without losing the thread. None of these rules is unusual. They are ordinary good practice, written down because an agent on a small machine has little room to recover from mistakes.
