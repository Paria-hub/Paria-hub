<div align="center">

<img src="./header_top.svg" width="100%" alt="Paria-hub Banner" />

<br/>

### Salut, je m'appelle **Paria** 👋

**AI-Assisted Software Engineer** • **TypeScript / React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)** • Simulateurs esport &amp; Web Apps.

<br/>

<a href="https://paria-hub.github.io/cs2-life-sim/">
  <img src="https://img.shields.io/badge/Jouer-CS2%20Life%20Sim%20v0.0.1-e59b2c?style=for-the-badge&logo=counterstrike&logoColor=0b1019" alt="Play CS2 Life Sim" />
</a>
<img src="https://komarev.com/ghpvc/?username=Paria-hub&color=e59b2c&style=for-the-badge&label=VUES" alt="Profile Views" />

<br/>

<sub>
  <a href="#-a-propos"><b>À propos</b></a> ·
  <a href="#-projet-phare"><b>Projet phare</b></a> ·
  <a href="#-stack"><b>Stack</b></a> ·
  <a href="#-statistiques"><b>Statistiques</b></a> ·
  <a href="#-discord"><b>Discord</b></a>
</sub>

</div>

<br/>

<p align="center"><img src="./divider.svg" width="85%" alt="" /></p>

## 💬 À propos

> **Salut !** Je m'appelle **Paria**, **AI-Assisted Software Engineer** passionné par les **simulateurs esport**, les **SPA typées** et les **architectures web modernes**.
> Je conçois, teste et déploie des applications complètes jouables directement dans le navigateur — propres, sécurisées et maintenables.

- 🎮 **Focus actuel** : [CS2 Life Sim — Road to Tier 1](https://paria-hub.github.io/cs2-life-sim/) (**`v0.0.1`**)
- 🤖 **Workflow** : Développement assisté par IA · revue de code · QA navigateur automatisée · **CI/CD GitHub Actions → GitHub Pages**
- 🛡️ **Approche backend** : **Supabase (PostgreSQL)** · **Row Level Security (RLS)** · fonctions **PL/pgSQL / RPC `SECURITY DEFINER`** · **RBAC**
- 🌍 **Internationalisation** : i18n automatique (`FR` / `EN` / `ES` / `PT` / `RU`)

<p align="center"><img src="./divider.svg" width="85%" alt="" /></p>

## 🎯 Projet phare : **CS2 Life Sim — Road to Tier 1**

<div align="center">

**Simulateur de carrière esport Counter-Strike (`CS:GO → CS2`, `2013 → 2027+`) jouable directement dans le navigateur.**

<br/>

[![Version](https://img.shields.io/badge/Version-v0.0.1-e59b2c?style=flat-square)](https://github.com/Paria-hub/cs2-life-sim)
[![Live](https://img.shields.io/badge/Live-GitHub%20Pages-22c55e?style=flat-square&logo=githubpages&logoColor=white)](https://paria-hub.github.io/cs2-life-sim/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://github.com/Paria-hub/cs2-life-sim)
[![Tests](https://img.shields.io/badge/Vitest-50%20passed-6e9f18?style=flat-square&logo=vitest&logoColor=white)](https://github.com/Paria-hub/cs2-life-sim)
[![Backend](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20RLS-3ecf8e?style=flat-square&logo=supabase&logoColor=white)](https://paria-hub.github.io/cs2-life-sim/)

<br/>

**Choisir la langue / Choose your language :**

[🇫🇷 Français](https://paria-hub.github.io/cs2-life-sim/?lang=fr) ·
[🇬🇧 English](https://paria-hub.github.io/cs2-life-sim/?lang=en) ·
[🇪🇸 Español](https://paria-hub.github.io/cs2-life-sim/?lang=es) ·
[🇧🇷 Português](https://paria-hub.github.io/cs2-life-sim/?lang=pt) ·
[🇷🇺 Русский](https://paria-hub.github.io/cs2-life-sim/?lang=ru)

</div>

<br/>

### Architecture & Ingénierie

| Couche | Implémentation technique |
| :--- | :--- |
| **Frontend** | **React 18**, **TypeScript (`strict`)**, **Vite 6** (code-splitting & lazy-loading, `0` warning), **PWA installable**, **i18n** auto (`5` langues). |
| **Moteur de simulation** | Modules purs découplés (`worldSim`, `balanceEngine`, `majorQualification`, `coachProposals`, `socialEngine`, `betrayalEngine`) : déclin d'âge irréversible (`30+ / 34+`), règle **ESIC / 322**, anti-exploit (`F5` draft persistence). |
| **Backend & Sécurité** | **Supabase Auth**, **PostgreSQL + RLS strict**, RPC `SECURITY DEFINER` (`admin_reset_stats`, `ping_online_presence`), **RBAC (`is_admin`)**, télémétrie prod-only (filtrée sur `DEV` / `localhost` / `webdriver`) & présence temps réel dédupliquée. |
| **Qualité & CI/CD** | **50 tests Vitest** dont **QA Gate `480/480`** rosters historiques et test **Monte Carlo (`10 000` tirages, `EV < prix`)**, **ErrorBoundary**, **GitHub Actions → GitHub Pages**. |

### Points clés gameplay (`2013 → 2027+`)

- **480 rosters HLTV authentiques** (`15` ères × `32` équipes), **107 logos Pixel Art `32×32`** adaptatifs par année & vitrine trophées `16×16` (Majors, Big Events, MVPs, Top 20, Grand Slam).
- **Simulation mondiale persistante** : points HLTV (`0–1 000 pts`), `Butterfly Effect` synchronisé, **paris intégrés `Team A vs Team B`** (cotes dynamiques) & **Pick'Em** (`Classic 16 GSL` / `RMR 24` / `VRS 32`).
- **Structure & Coach** : trésorerie `orgLedger`, LANs locales réelles (`Pixel LAN Colmar`, `Gamers Assembly`, `Lyon e-Sport`…), montée `Amateur → T3 → T2 → T1` & déblocage **`Coach (HoF)`**.
- **Écosystème complet** : Gala **HLTV Awards** (4 scènes), Académies (`14–17 ans`), Rivalités & Trahisons (**Nemesis AI**), caisses filtrées par ère & **4 slots locaux atomiques** avec rollback.

### Principes d'ingénierie

- **Strict Typing & Pure Logic** : contrats TypeScript centralisés (`src/types/game.ts`) et règles métier isolées des composants UI.
- **Zero-Trust Client RBAC** : aucun secret ni mot de passe admin côté bundle ; permissions vérifiées côté serveur **PostgreSQL (RLS / RPC)**.
- **Automated QA Gates** : build TypeScript strict, tests unitaires / Monte Carlo et vérification E2E navigateur avant publication.

### Roadmap

- 🎮 Gameplay dédié du rôle principal **`Coach`** (draft, timeouts live, anti-strat, budget d'org & *Coach of the Year*).
- 🪙 Stickers autographiés & Capsules Major (royalties Valve dynamiques).
- 🎙️ Interviews post-match à impact médiatique (Fans, Loyauté, Chimie, Sponsors).

<p align="center">
  <a href="https://paria-hub.github.io/cs2-life-sim/"><b>▶ Lancer le jeu</b></a> ·
  <a href="https://github.com/Paria-hub/cs2-life-sim"><b>📦 Code source</b></a>
</p>

> [!NOTE]
> **Confidentialité & déploiement** : sauvegardes privées locales par navigateur (rollback atomique), email utilisateur jamais affiché publiquement (pseudo uniquement), mises à jour déployées en continu sur **GitHub Pages** (`Ctrl + Shift + R`).

<p align="center"><img src="./divider.svg" width="85%" alt="" /></p>

## 🛠️ Stack

<div align="center">

[![Skills](https://skillicons.dev/icons?i=html,css,js,ts,react,vite,vitest,nodejs,supabase,postgres,git,github,vscode&theme=dark)](https://github.com/Paria-hub)

</div>

<p align="center"><img src="./divider.svg" width="85%" alt="" /></p>

## 📊 Statistiques

<div align="center">

<img height="165" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=Paria-hub&theme=tokyonight" alt="GitHub Stats" />
<img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Paria-hub&layout=compact&langs_count=6&theme=tokyonight&hide_border=true" alt="Top Languages" />

<br/>

<img src="https://streak-stats.demolab.com?user=Paria-hub&theme=tokyonight&hide_border=true&ring=e59b2c&fire=e59b2c&currStreakLabel=e59b2c" alt="GitHub Streak" />

<br/>

<img src="https://ghchart.rshah.org/e59b2c/Paria-hub" alt="Contribution Graph" />

</div>

<p align="center"><img src="./divider.svg" width="85%" alt="" /></p>

## 🎧 Discord

<div align="center">

> Une idée de feature, un bug sur **CS2 Life Sim**, ou juste envie de discuter ?

<a href="https://discord.com/users/paria1608">
  <img src="https://img.shields.io/badge/Discord-@paria1608-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord paria1608" />
</a>
<br/>
<sub>Discord : <code>@paria1608</code> (<b>099Paria</b>)</sub>

</div>

<br/>

<img src="./header_bottom.svg" width="100%" alt="" />
