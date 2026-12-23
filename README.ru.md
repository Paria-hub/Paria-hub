<img src="./header_paria.svg" width="100%" alt="PARIA" />

[Français](./README.md) · [English](./README.en.md) · [Español](./README.es.md) · [Português](./README.pt.md) · **Русский**

### 👋 Привет, меня зовут **Paria**

**AI-Assisted Software Engineer** • **TypeScript / React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 Я проектирую, тестирую и разворачиваю **киберспортивные симуляторы** и **типизированные веб-приложения**, в которые можно играть прямо в браузере — чистые, безопасные и проверенные **автоматизированным QA Red-Team аудитом**.

---

### CS2 Life Sim

<a href="https://paria-hub.github.io/cs2-life-sim/">
  <img src="./hero-arena.jpg" width="100%" alt="CS2 Life Sim — Road to Tier 1" />
</a>

**Карьера про-игрока в Counter-Strike с 2013 по 2027+ год прямо в браузере.**

`480 исторических составов` · `15 эпох` · `5 языков` · `60 автотестов`

- **Мир, который живёт без тебя**: рейтинг HLTV, трансферы ИИ (*Butterfly Effect*) и мейджоры развиваются сезон за сезоном.
- **Полноценная карьера**: от локальных LAN-турниров до Tier 1, с академиями (`< 18 лет`), соперничеством, предательствами и сценариями `Роль × Карта` (`MR15` / `MR12`).
- **Ставки, Pick'Em и 𝕏 Pulse**: динамические коэффициенты, три формата мейджоров (`Classic 16` / `RMR 24` / `VRS 32`) и процедурная соцлента.
- **Яркий финал сезона**: церемония HLTV Awards, витрина трофеев в Pixel Art и постоянный Зал славы (Hall of Fame).

Строгий TypeScript, React 18, Vite 6 и Supabase (PostgreSQL + RLS). Игровая логика отделена от интерфейса, права администратора проверяются на сервере, а **60 автотестов Vitest** покрывают проект (`0` предупреждений сборки).

**Следующий шаг**: полноценный режим тренера (`HoF`), автограф-стикеры с роялти и отдельный баннер LAN-бана.

[Играть](https://paria-hub.github.io/cs2-life-sim/) · [Исходный код](https://github.com/Paria-hub/cs2-life-sim)

---

### QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
  <img src="./header_nogo.svg" width="100%" alt="NO-GO — QA Red Team Agent" />
</a>

**Процесс QA-аудита, который атакует мои проекты раньше игроков и выносит вердикт `GO` или `NO-GO`.**

1. **Понять**: чтение спецификаций и изменений, выявление рисков экономики и читов.
2. **Атаковать**: двойной Red-Team аудит кода + живого браузера по текущему функционалу, новинкам и эксплойтам (`F5`, двойной клик, гомоглифы, подмена сохранений).
3. **Оценить**: строгая проверка консоли, сети и набора тестов под стек проекта перед любым вердиктом.
4. **Отчитаться**: построчно отслеженные исправления и регрессионные тесты в соответствии со стеком проекта.

[Документация](https://github.com/Paria-hub/qa-red-team-agent) · [Исходный код](https://github.com/Paria-hub/qa-red-team-agent)

---

### Как я работаю

- **Доказательство через запуск.** Ни одна фича не принимается без строгой сборки, набора автотестов под язык проекта (проверка типов, юнит-тесты, симуляции) и реальной проверки в браузере (`0` ошибок консоли, `0` 404).
- **Ноль доверия на клиенте.** Никаких секретов и привилегий в браузере: аккаунты, телеметрия и права (`is_admin`) проверяются в **PostgreSQL** через **Row Level Security (RLS)** и функции **`RPC SECURITY DEFINER`** (`SET search_path = public`).
- **Изолированный и отказоустойчивый движок.** Чистая бизнес-логика отделена от React UI (`worldSim`, `integrityEngine`, `socialFeedEngine`, `saveManager`) с атомарными сохранениями с откатом и строгой санитизацией от повреждения `localStorage`.
- **ИИ предлагает, я проверяю.** Разработка с ИИ под контролем **QA Red-Team аудита** (поиск экономических эксплойтов, спама, обходов через `F5`, гомоглифов) перед каждым слиянием в `main` и деплоем на **GitHub Pages**.

---

### Навыки

<p>
  <img src="https://skillicons.dev/icons?i=ts,react,vite,vitest,js,supabase,postgres,git,html,css&theme=dark" alt="Технический стек" />
</p>

---

### Статистика

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=Paria-hub&show_icons=true&theme=github_dark&bg_color=0d1117&hide_border=true" alt="GitHub Stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Paria-hub&layout=compact&langs_count=6&theme=github_dark&bg_color=0d1117&hide_border=true" alt="Most Used Languages" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Paria-hub&theme=github-dark-blue&background=0d1117&hide_border=true&ring=f0f6fc&fire=e59b2c&currStreakLabel=e59b2c" alt="GitHub Streak" />
</p>

---

### Контакты

Есть идея, баг или вопрос? Напиши мне в Discord: `paria1608`

<img src="./header_bottom.svg" width="100%" alt="" />
