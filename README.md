<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/paria-dark.svg">
  <img src="./assets/paria-light.svg" width="100%" alt="Paria">
</picture>

**English** · [Français](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.fr.md) · [Español](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.es.md) · [Português](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.pt.md) · [Deutsch](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.de.md) · [Русский](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.ru.md)

### 👋 Hi, I'm **Paria**

**AI-Assisted Software Engineer** • **TypeScript / JavaScript / HTML / CSS / PLpgSQL / C++ / C# / Python / PowerShell / Markdown** • **Unreal Engine 5 / Unity / Blender** • **React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 I design, test, and ship **esports simulators** &amp; **typed web applications** playable directly in the browser — clean, secure, and verified by **automated QA Red-Team audits**.

🕹️ New: **[Promptcade](https://github.com/Paria-hub/promptcade)**, an **AI agent** that turns a plain game idea into a precise technical prompt for Unity, Unreal, Blender, Roblox, Godot and the web.

🔧 New: **[Respec](https://github.com/Paria-hub/respec)**, a **token-saving AI kit** to **remaster** and **statically recompile** legally owned games — built to work in symbiosis with **[Freebuff](https://github.com/CodebuffAI/freebuff)**, Claude Code, Codex, Cursor, Gemini CLI, Windsurf and GitHub Copilot.

## CS2 Life Sim

<p><a href="https://paria-hub.github.io/cs2-life-sim/?lang=en">
  <img src="./assets/cs2-or.jpg" width="100%" alt="A team standing in front of a trophy in an esports arena">
</a></p>

**A Counter-Strike pro career, from 2013 to 2027, playable in the browser.**

**480** historical rosters · **8** starting eras · **6** languages · automated tests (CI)

- **A world that moves without you**: rankings, transfers and Majors carry on season after season
- **A full career**: from local LANs to Tier 1, with academies, rivalries and betrayals
- **Betting and Pick'Em**: dynamic odds and three Major formats
- **A proper season finale**: an HLTV Awards gala and a trophy cabinet

Strict TypeScript, React and Supabase. Game rules are kept apart from the interface, permissions are checked on the server, and automated tests cover the project.

**Coming next**: a real Coach mode, autographed stickers and post-match interviews.

[**Play**](https://paria-hub.github.io/cs2-life-sim/?lang=en) · [Source code](https://github.com/Paria-hub/cs2-life-sim)

## QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/nogo-dark.svg">
  <img src="./assets/nogo-light.svg" width="100%" alt="NO-GO">
</picture>
</a>

**A QA agent that attacks a video game before its players do, then returns a GO or NO-GO verdict.**

1. **Understand**: it identifies the project's engine, language and test tools, then maps the risks
2. **Attack**: 1 to 6 agents test existing features, new ones and weak spots, using the project's own commands
3. **Judge**: a fresh agent repeats the audit; with no proof of execution, nothing passes
4. **Report**: a clear report, and a memory of bugs for next time

**Designed to adapt to your project:** TypeScript, Python, C#, Rust, Go, Java, Unity, Godot, and more

Markdown and JavaScript, no dependencies, works with any AI model. Nothing starts without human approval.

[**Documentation**](https://github.com/Paria-hub/qa-red-team-agent) · [Source code](https://github.com/Paria-hub/qa-red-team-agent)

## Promptcade

<a href="https://github.com/Paria-hub/promptcade">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/prompt-dark.svg">
  <img src="./assets/prompt-light.svg" width="100%" alt="Promptcade">
</picture>
</a>

**An agent that turns a plain game idea into a precise technical prompt.**

1. **Understand**: you describe your idea in simple words, it finds the professional terms
2. **Choose**: it keeps only the keywords that fit the engine, the style and one of 5 levels of detail
3. **Write**: a prompt ready to copy, with values and criteria to check the result
4. **Follow up**: a memory for each project, and a written record of what you approve
5. **Structure**: a guide to clean code and architecture, so that other developers can read, understand and join the project

**New:** the `/promptcade architecture` command checks a project in four levels, from shareable to studio. It covers C++ headers, folders, documentation and the Makefile, with ready-to-fill templates. For now it is made for Unreal Engine and C++; the other engines will come in future updates.

**Covers:** Unity, Unreal, Blender, Roblox, Godot and the web

2,900+ English keywords, explained in French or English (you choose), and 250+ free resources with their licenses. First version, still to be field-tested.

[**Documentation**](https://github.com/Paria-hub/promptcade) · [Source code](https://github.com/Paria-hub/promptcade)

## Videos

| **Promptcade + QA Red Team Agent** (EN · 2:07) | **What's New in Promptcade** (EN · 1:10) |
| :---: | :---: |
| <a href="https://paria-hub.github.io/Paria-hub/?v=presentation"><img src="./assets/presentation-agents-poster.jpg" width="100%" alt="Watch presentation: Promptcade and QA Red Team Agent (English)"></a> | <a href="https://paria-hub.github.io/Paria-hub/?v=promptcade"><img src="./assets/promptcade-whats-new-poster.jpg" width="100%" alt="Watch video: What's new in Promptcade, PR #13 to #16 (English)"></a> |
| [▶ Watch video](https://paria-hub.github.io/Paria-hub/?v=presentation) | [▶ Watch video](https://paria-hub.github.io/Paria-hub/?v=promptcade) |

## Respec

<a href="https://github.com/Paria-hub/respec">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/respec-dark.svg">
  <img src="./assets/respec-light.svg" width="100%" alt="Respec">
</picture>
</a>

**A token-saving kit that guides beginners through remastering and statically recompiling legally owned games.**

1. **Triage**: identifies format, SHA-256 hash, graphics API and installed build tools (`triage.ps1` / `triage.sh`)
2. **Isolate**: strict `--mode recomp` vs `--mode remaster` install (**0 cross-track leaks**) so your AI never wastes tokens on the wrong track
3. **Automate**: bounded `Build → Boot → Log → Revert` loop (`auto-loop.ps1` / `.sh`), Golden Oracle diffing (`oracle-diff.py`), visual frame checks (`frame-check.py`), and shared SDK stub recipes
4. **Remaster safely**: automatic `_backup/` + 1-click `RESTORE_ORIGINAL`, pilot texture batching (`chaiNNer` / `Upscayl`), and a subtle faithful ReShade preset
5. **Works in symbiosis**: built for **[Freebuff](https://github.com/CodebuffAI/freebuff)** (free unlimited CLI), Claude Code, Codex, Gemini CLI, Antigravity, Cursor, Windsurf, GitHub Copilot, and web chats

Zero-dependency installer (`node install.js`), one-command toolchain check (`check-toolchain.ps1` / `.sh`), CI-verified, BYO legal files only.

[**Documentation**](https://github.com/Paria-hub/respec) · [Source code](https://github.com/Paria-hub/respec)

## Redline

<a href="https://github.com/Paria-hub/redline-agent">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/redline-dark.svg">
  <img src="./assets/redline-light.svg" width="100%" alt="Redline">
</picture>
</a>

**A multi-level code review agent built on industry standards, Lua/Luau-first, with optional Promptcade rules.**

1. **5 review levels**: from `1 · Light` (< 30 lines) to `5 · Max` (full team audit with an independent judge)
2. **Industry standards**: grounded in `google/eng-practices`, `OWASP/CheatSheetSeries`, `clean-code`, `Conventional Comments`, `pr-agent`, and `semgrep`
3. **Lua/Luau first**: dedicated checklist for Lua 5.1–5.4, Roblox Luau, FiveM, LÖVE2D, and Neovim (globals, `#t`, `table.remove`, server authority, SQL injection, `pcall`, `:Connect` leaks)
4. **Dual profiles**: works standalone (`standard`, no Promptcade required) or with Promptcade rules (`promptcade`: 100% free, 3 actions max, security kept off GitHub)
5. **Two report modes + Exam**: `PRO` or progressive `EASY` (5 levels), zero-dependency installer (`node install.js`), and a built-in Lua exam (8 hidden bugs, 3 traps)

[**Documentation**](https://github.com/Paria-hub/redline-agent) · [Source code](https://github.com/Paria-hub/redline-agent)

## How I work

- **Proof first.** A test with no record of running does not count.
- **Nothing sensitive in the client.** Permissions are checked by the database.
- **AI suggests, I decide.** Code review and tests before every release.

## Skills

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-dark.svg">
  <img src="./assets/stack-light.svg" width="100%" alt="TypeScript, React, Vite, Vitest, Node.js, Supabase, PostgreSQL, GitHub Actions, Git, HTML, CSS, JavaScript, C++, C#, Python, PowerShell, Unreal Engine, Unity, Blender, Roblox">
</picture>

## Stats

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/langs-en-dark.svg">
    <img height="205" src="./assets/langs-en-light.svg" alt="Most used languages (%)">
  </picture>
</p>

## Contact

An idea, a bug or a question? Message me on Discord: `paria1608`

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/fin-dark.svg">
  <img src="./assets/fin-light.svg" width="100%" alt="">
</picture>
