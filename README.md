<img src="./header_paria.svg" width="100%" alt="PARIA" />

**English** · [Français](./README.fr.md) · [Español](./README.es.md) · [Português](./README.pt.md) · [Русский](./README.ru.md)

### 👋 Hi, I'm **Paria**

**AI-Assisted Software Engineer** • **TypeScript / React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 I design, test, and ship **esports simulators** &amp; **typed web applications** playable directly in the browser — clean, secure, and verified by **automated QA Red-Team audits**.

---

### CS2 Life Sim

<a href="https://paria-hub.github.io/cs2-life-sim/">
  <img src="./hero-arena.jpg" width="100%" alt="CS2 Life Sim — Road to Tier 1" />
</a>

**A Counter-Strike pro player career, from 2013 to 2027+, playable in the browser.**

`480 historical rosters` · `15 eras` · `5 languages` · `60 automated tests`

- **A living world around you**: HLTV rankings, AI transfers (*Butterfly Effect*), and Majors progress season after season.
- **A complete career**: from local LANs to Tier 1, with academies (`< 18`), rivalries, betrayals, and `Role × Map` scenarios (`MR15` / `MR12`).
- **Betting, Pick'Em & 𝕏 Pulse**: dynamic odds, three Major formats (`Classic 16` / `RMR 24` / `VRS 32`), and a procedural social feed.
- **A staged end of season**: HLTV Awards gala, Pixel Art trophy showcase, and permanent Hall of Fame.

Strict TypeScript, React 18, Vite 6, and Supabase (PostgreSQL + RLS). Game rules are decoupled from the UI, admin rights are verified server-side, and **60 automated Vitest tests** cover the project (`0` build warnings).

**Next up**: a full Coach mode (`HoF`), autographed stickers with royalties, and a dedicated LAN-ban banner.

[Play](https://paria-hub.github.io/cs2-life-sim/) · [Source code](https://github.com/Paria-hub/cs2-life-sim)

---

### QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
  <img src="./header_nogo.svg" width="100%" alt="NO-GO — QA Red Team Agent" />
</a>

**A QA audit workflow that attacks my projects before players do, then delivers a `GO` or `NO-GO` verdict.**

1. **Understand**: read specs and changes, spot economy and cheat risks.
2. **Attack**: dual Red-Team audit on code + live browser across existing features, new additions, and exploits (`F5`, double-click, homoglyphs, save tampering).
3. **Judge**: strict verification of console, network, and project-appropriate test suite evidence before any verdict.
4. **Report**: line-by-line traced fixes and regression tests added according to the project stack.

[Documentation](https://github.com/Paria-hub/qa-red-team-agent) · [Source code](https://github.com/Paria-hub/qa-red-team-agent)

---

### How I work

- **Proof through execution.** No feature is validated without a strict build, an automated test suite tailored to the project's language (type-checking, unit tests, simulations), and real browser verification (`0` console errors, `0` 404s).
- **Zero client-side trust.** No secrets or privileges in the browser: accounts, telemetry, and permissions (`is_admin`) are verified on **PostgreSQL** via **Row Level Security (RLS)** and **`RPC SECURITY DEFINER`** functions (`SET search_path = public`).
- **Decoupled & resilient engine.** Pure business logic separated from the React UI (`worldSim`, `integrityEngine`, `socialFeedEngine`, `saveManager`) with atomic rollback saves and strict sanitization against `localStorage` corruption.
- **AI proposes, I validate.** AI-assisted development backed by **QA Red-Team audits** (economy exploits, spam, `F5` bypasses, homoglyphs) before every merge to `main` and **GitHub Pages** deployment.

---

### Skills

<p>
  <img src="https://skillicons.dev/icons?i=ts,react,vite,vitest,js,supabase,postgres,git,html,css&theme=dark" alt="Tech stack" />
</p>

---

### Stats

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=Paria-hub&show_icons=true&theme=github_dark&bg_color=0d1117&hide_border=true" alt="GitHub Stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Paria-hub&layout=compact&langs_count=6&theme=github_dark&bg_color=0d1117&hide_border=true" alt="Most Used Languages" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Paria-hub&theme=github-dark-blue&background=0d1117&hide_border=true&ring=f0f6fc&fire=e59b2c&currStreakLabel=e59b2c" alt="GitHub Streak" />
</p>

---

### Contact

An idea, a bug, or a question: message me on Discord, `paria1608`

<img src="./header_bottom.svg" width="100%" alt="" />
