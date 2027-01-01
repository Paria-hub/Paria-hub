<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/paria-dark.svg">
  <img src="./assets/paria-light.svg" width="100%" alt="Paria">
</picture>

[English](https://github.com/Paria-hub) · [Français](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.fr.md) · **Español** · [Português](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.pt.md) · [Deutsch](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.de.md) · [Русский](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.ru.md)

### 👋 Hola, me llamo **Paria**

**AI-Assisted Software Engineer** • **TypeScript / JavaScript / HTML / CSS / PLpgSQL / C++ / C# / Python / PowerShell / Markdown** • **Unreal Engine 5 / Unity / Blender** • **React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 Diseño, pruebo y despliego **simuladores de esports** y **aplicaciones web tipadas** jugables directamente en el navegador — limpias, seguras y verificadas mediante **auditorías QA Red-Team automatizadas**.

🕹️ Nuevo: **[Promptcade](https://github.com/Paria-hub/promptcade)**, un **agente de IA** que convierte una idea de juego sencilla en un prompt técnico preciso para Unity, Unreal, Blender, Roblox, Godot y la web.

🔧 Nuevo: **[Respec](https://github.com/Paria-hub/respec)**, un **kit de IA que ahorra tokens** para **remasterizar** y **recompilar estáticamente** juegos legales — diseñado en simbiosis con **[Freebuff](https://github.com/CodebuffAI/freebuff)**, Claude Code, Codex, Cursor, Gemini CLI, Windsurf y GitHub Copilot.

## CS2 Life Sim

<p><a href="https://paria-hub.github.io/cs2-life-sim/?lang=es">
  <img src="./assets/cs2-or.jpg" width="100%" alt="Un equipo ante un trofeo en un estadio de esports">
</a></p>

**Una carrera de jugador profesional de Counter-Strike, de 2013 a 2027, jugable en el navegador.**

**480** plantillas históricas · **8** eras de inicio · **6** idiomas · pruebas automatizadas (CI)

- **Un mundo que avanza sin ti**: clasificación, fichajes y Majors siguen temporada tras temporada
- **Una carrera completa**: de las LAN locales al Tier 1, con academias, rivalidades y traiciones
- **Apuestas y Pick'Em**: cuotas dinámicas y tres formatos de Major
- **Un final de temporada con gala**: los HLTV Awards y una vitrina de trofeos

TypeScript estricto, React y Supabase. Las reglas del juego están separadas de la interfaz, los permisos se verifican en el servidor y pruebas automatizadas cubren el proyecto.

**Próximamente**: un verdadero modo Coach, stickers autografiados y entrevistas tras los partidos.

[**Jugar**](https://paria-hub.github.io/cs2-life-sim/?lang=es) · [Código fuente](https://github.com/Paria-hub/cs2-life-sim)

## QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/nogo-dark.svg">
  <img src="./assets/nogo-light.svg" width="100%" alt="NO-GO">
</picture>
</a>

**Un agente de QA que ataca un videojuego antes que sus jugadores y luego da un veredicto GO o NO-GO.**

1. **Comprender**: identifica el motor, el lenguaje y las herramientas de prueba del proyecto, y localiza los riesgos
2. **Atacar**: de 1 a 6 agentes prueban lo existente, lo nuevo y los puntos débiles, con los comandos del proyecto
3. **Juzgar**: un agente nuevo repite la auditoría; sin prueba de ejecución, nada se aprueba
4. **Informar**: un informe claro y una memoria de errores para la próxima vez

**Pensado para adaptarse a tu proyecto:** TypeScript, Python, C#, Rust, Go, Java, Unity, Godot, etc.

Markdown y JavaScript, sin dependencias, compatible con cualquier modelo de IA. Nada empieza sin autorización humana.

[**Documentación**](https://github.com/Paria-hub/qa-red-team-agent/blob/HEAD/docs/es/README.md) · [Código fuente](https://github.com/Paria-hub/qa-red-team-agent)

## Promptcade

<a href="https://github.com/Paria-hub/promptcade">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/prompt-dark.svg">
  <img src="./assets/prompt-light.svg" width="100%" alt="Promptcade">
</picture>
</a>

**Un agente que convierte una idea de juego sencilla en un prompt técnico preciso.**

1. **Comprender**: describes tu idea con palabras simples y él encuentra los términos profesionales
2. **Elegir**: conserva solo las palabras clave adecuadas al motor, al estilo y a uno de los 5 niveles de detalle
3. **Escribir**: un prompt listo para copiar, con valores y criterios para comprobar el resultado
4. **Seguir**: una memoria por proyecto y un registro escrito de lo que apruebas
5. **Estructurar**: una guía de código limpio y arquitectura, para que otros desarrolladores puedan leer, entender y unirse al proyecto

**Nuevo:** el comando `/promptcade architecture` evalúa un proyecto en cuatro niveles, de compartible a estudio. Abarca los headers de C++, las carpetas, la documentación y el Makefile, con plantillas listas para rellenar. Por ahora está pensado para Unreal Engine y C++; los demás motores llegarán en próximas actualizaciones.

**Compatible con:** Unity, Unreal, Blender, Roblox, Godot y la web

Más de 2900 palabras clave en inglés, explicadas en francés o en inglés (a elegir), y 250 recursos gratuitos con su licencia. Primera versión, aún por probar a fondo.

[**Documentación**](https://github.com/Paria-hub/promptcade) · [Código fuente](https://github.com/Paria-hub/promptcade)

## Respec

<a href="https://github.com/Paria-hub/respec">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/respec-dark.svg">
  <img src="./assets/respec-light.svg" width="100%" alt="Respec">
</picture>
</a>

**Un kit que ahorra tokens y guía a principiantes para remasterizar y recompilar estáticamente juegos legales.**

1. **Triage**: identifica el formato, hash SHA-256, API gráfica y herramientas instaladas (`triage.ps1` / `triage.sh`)
2. **Aislar**: instalación estricta `--mode recomp` vs `--mode remaster` (**0 fugas cruzadas**) para no gastar tokens en la pista equivocada
3. **Automatizar**: bucle acotado `Build → Boot → Log → Revert` (`auto-loop.ps1` / `.sh`), diff Golden Oracle (`oracle-diff.py`), comprobación visual (`frame-check.py`) y recetas SDK compartidas
4. **Remasterizar seguro**: `_backup/` + `RESTORE_ORIGINAL` en 1 clic, lote piloto de texturas (`chaiNNer` / `Upscayl`) y preset ReShade fiel
5. **En simbiosis**: hecho para **[Freebuff](https://github.com/CodebuffAI/freebuff)** (CLI gratuito ilimitado), Claude Code, Codex, Gemini CLI, Antigravity, Cursor, Windsurf, GitHub Copilot y chats web

Instalador sin dependencias (`node install.js`), verificación de herramientas en un comando (`check-toolchain.ps1` / `.sh`), verificado por CI, solo archivos legales propios (BYO).

[**Documentación**](https://github.com/Paria-hub/respec) · [Código fuente](https://github.com/Paria-hub/respec)

## Redline

<a href="https://github.com/Paria-hub/redline-agent">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/redline-dark.svg">
  <img src="./assets/redline-light.svg" width="100%" alt="Redline">
</picture>
</a>

**Un agente de revisión de código multinivel basado en estándares de la industria, centrado en Lua/Luau, con perfil Promptcade opcional.**

1. **5 niveles de revisión**: desde `1 · Ligero` (< 30 líneas) hasta `5 · Max` (equipo + juez independiente)
2. **Estándares de la industria**: `google/eng-practices`, `OWASP/CheatSheetSeries`, `clean-code`, `Conventional Comments`, `pr-agent` y `semgrep`
3. **Prioridad Lua/Luau**: lista dedicada para Lua 5.1–5.4, Roblox Luau, FiveM, LÖVE2D y Neovim (globales, `#t`, `table.remove`, autoridad de servidor, SQL, `pcall`, fugas `:Connect`)
4. **Doble perfil**: autónomo (`standard`, sin Promptcade) o con reglas Promptcade (`promptcade`)
5. **Dos formatos + Examen**: `PRO` o `FÁCIL` progresivo (5 niveles), instalador sin dependencias (`node install.js`) y examen Lua (8 fallos ocultos, 3 trampas)

[**Documentación**](https://github.com/Paria-hub/redline-agent) · [Código fuente](https://github.com/Paria-hub/redline-agent)

## Mi forma de trabajar

- **Primero, la prueba.** Un test sin registro de ejecución no cuenta.
- **Nada sensible en el cliente.** La base de datos verifica los permisos.
- **La IA propone, yo decido.** Revisión de código y pruebas antes de cada publicación.

## Habilidades

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-dark.svg">
  <img src="./assets/stack-light.svg" width="100%" alt="TypeScript, React, Vite, Vitest, Node.js, Supabase, PostgreSQL, GitHub Actions, Git, HTML, CSS, JavaScript, C++, C#, Python, PowerShell, Unreal Engine, Unity, Blender, Roblox">
</picture>

## Estadísticas

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/langs-es-dark.svg">
    <img height="205" src="./assets/langs-es-light.svg" alt="Lenguajes más usados (%)">
  </picture>
</p>

## Contacto

¿Una idea, un error o una pregunta? Escríbeme por Discord: `paria1608`

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/fin-dark.svg">
  <img src="./assets/fin-light.svg" width="100%" alt="">
</picture>
