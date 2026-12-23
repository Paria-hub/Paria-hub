<img src="./header_paria.svg" width="100%" alt="PARIA" />

**Français** · [English](https://paria-hub.github.io/cs2-life-sim/?lang=en) · [Español](https://paria-hub.github.io/cs2-life-sim/?lang=es) · [Português](https://paria-hub.github.io/cs2-life-sim/?lang=pt) · [Русский](https://paria-hub.github.io/cs2-life-sim/?lang=ru)

### 👋 Salut, je m'appelle **Paria**

**AI-Assisted Software Engineer** • **TypeScript / React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 Je conçois, teste et déploie des **simulateurs esport** &amp; **applications web typées** jouables directement dans le navigateur — propres, sécurisées et vérifiées par **QA Red-Team automatisée**.

---

### CS2 Life Sim

<a href="https://paria-hub.github.io/cs2-life-sim/">
  <img src="./hero-arena.jpg" width="100%" alt="CS2 Life Sim — Road to Tier 1" />
</a>

**Une carrière de joueur pro Counter-Strike, de 2013 à 2027+, jouable dans le navigateur.**

`480 effectifs historiques` · `15 époques` · `5 langues` · `60 tests automatisés`

- **Un monde qui vit sans toi** : classement HLTV, transferts IA (*Butterfly Effect*) et Majors avancent saison après saison.
- **Une carrière complète** : des LAN locales au Tier 1, avec académies (`< 18 ans`), rivalités, trahisons et scénarios `Rôle × Map` (`MR15` / `MR12`).
- **Paris, Pick'Em & 𝕏 Pulse** : cotes dynamiques, trois formats de Major (`Classic 16` / `RMR 24` / `VRS 32`) et feed social procédural.
- **Une fin de saison en scène** : gala des HLTV Awards, vitrine à trophées Pixel Art et Hall of Fame permanent.

TypeScript strict, React 18, Vite 6 et Supabase (PostgreSQL + RLS). Les règles du jeu sont séparées de l'interface, les droits admin sont vérifiés côté serveur et **60 tests automatisés Vitest** couvrent le projet (`0` warning build).

**Prochaine étape** : un vrai mode Coach (`HoF`), des stickers autographiés avec royalties et une bannière LAN-ban dédiée.

[Jouer](https://paria-hub.github.io/cs2-life-sim/) · [Code source](https://github.com/Paria-hub/cs2-life-sim)

---

### QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
  <img src="./header_nogo.svg" width="100%" alt="NO-GO — QA Red Team Agent" />
</a>

**Un workflow d'audit QA qui attaque mes projets avant les joueurs, puis rend un verdict `GO` ou `NO-GO`.**

1. **Comprendre** : lecture des specs et des changements, repérage des risques d'économie et de triche.
2. **Attaquer** : double audit Red-Team code + navigateur live sur l'existant, les nouveautés et les exploits (`F5`, double-clic, homoglyphes, save tampering).
3. **Juger** : vérification stricte des preuves console, réseau et suite de tests adaptée au projet avant tout verdict.
4. **Rapporter** : correctifs tracés ligne par ligne et tests de non-régression ajoutés selon la stack du projet.

[Documentation](https://github.com/Paria-hub/qa-red-team-agent) · [Code source](https://github.com/Paria-hub/qa-red-team-agent)

---

### Ma façon de travailler

- **La preuve par l'exécution.** Aucune feature n'est validée sans build strict, suite de tests automatisés adaptée au langage du projet (type-checking, tests unitaires, simulations) et contrôle réel dans le navigateur (`0` erreur console, `0` 404).
- **Zéro confiance côté client.** Aucun secret ni privilège côté navigateur : les comptes, la télémétrie et les droits (`is_admin`) sont vérifiés côté **PostgreSQL** via **Row Level Security (RLS)** et fonctions **`RPC SECURITY DEFINER`** (`SET search_path = public`).
- **Moteur découplé & résilient.** Logique métier pure séparée de l'UI React (`worldSim`, `integrityEngine`, `socialFeedEngine`, `saveManager`) avec sauvegardes atomiques à rollback et sanitisation stricte contre la corruption `localStorage`.
- **L'IA propose, je valide.** Développement assisté par IA encadré par des **audits QA Red-Team** (détection d'exploits économie, spam, contournements `F5`, homoglyphes) avant chaque merge sur `main` et déploiement **GitHub Pages**.

---

### Compétences

<p>
  <img src="https://skillicons.dev/icons?i=ts,react,vite,vitest,js,supabase,postgres,git,html,css&theme=dark" alt="Stack technique" />
</p>

---

### Statistiques

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=Paria-hub&show_icons=true&theme=github_dark&bg_color=0d1117&hide_border=true" alt="GitHub Stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Paria-hub&layout=compact&langs_count=6&theme=github_dark&bg_color=0d1117&hide_border=true" alt="Most Used Languages" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Paria-hub&theme=github-dark-blue&background=0d1117&hide_border=true&ring=f0f6fc&fire=e59b2c&currStreakLabel=e59b2c" alt="GitHub Streak" />
</p>

---

### Contact

Une idée, un bug ou une question : écris-moi sur Discord, `paria1608`

<img src="./header_bottom.svg" width="100%" alt="" />
