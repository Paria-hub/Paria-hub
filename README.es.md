<img src="./header_paria.svg" width="100%" alt="PARIA" />

[English](./README.md) · [Français](./README.fr.md) · **Español** · [Português](./README.pt.md) · [Русский](./README.ru.md)

### 👋 Hola, me llamo **Paria**

**AI-Assisted Software Engineer** • **TypeScript / React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 Diseño, pruebo y despliego **simuladores de esports** y **aplicaciones web tipadas** jugables directamente en el navegador — limpias, seguras y verificadas mediante **auditorías QA Red-Team automatizadas**.

---

### CS2 Life Sim

<a href="https://paria-hub.github.io/cs2-life-sim/">
  <img src="./hero-arena.jpg" width="100%" alt="CS2 Life Sim — Road to Tier 1" />
</a>

**Una carrera de jugador profesional de Counter-Strike, de 2013 a 2027+, jugable en el navegador.**

`480 plantillas históricas` · `15 eras` · `5 idiomas` · `60 tests automatizados`

- **Un mundo que vive sin ti**: el ranking HLTV, los fichajes de la IA (*Butterfly Effect*) y los Majors avanzan temporada tras temporada.
- **Una carrera completa**: desde LANs locales hasta Tier 1, con academias (`< 18 años`), rivalidades, traiciones y escenarios `Rol × Mapa` (`MR15` / `MR12`).
- **Apuestas, Pick'Em y 𝕏 Pulse**: cuotas dinámicas, tres formatos de Major (`Classic 16` / `RMR 24` / `VRS 32`) y feed social procedural.
- **Un final de temporada en escena**: gala de los HLTV Awards, vitrina de trofeos Pixel Art y Hall of Fame permanente.

TypeScript estricto, React 18, Vite 6 y Supabase (PostgreSQL + RLS). Las reglas del juego están separadas de la interfaz, los permisos de administrador se verifican en el servidor y **60 tests automatizados Vitest** cubren el proyecto (`0` warnings de build).

**Próximo paso**: un verdadero modo Coach (`HoF`), stickers autografiados con regalías y un banner dedicado para LAN-ban.

[Jugar](https://paria-hub.github.io/cs2-life-sim/) · [Código fuente](https://github.com/Paria-hub/cs2-life-sim)

---

### QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
  <img src="./header_nogo.svg" width="100%" alt="NO-GO — QA Red Team Agent" />
</a>

**Un flujo de auditoría QA que ataca mis proyectos antes que los jugadores y emite un veredicto `GO` o `NO-GO`.**

1. **Comprender**: lectura de especificaciones y cambios, detección de riesgos económicos y de trampas.
2. **Atacar**: doble auditoría Red-Team en código + navegador en vivo sobre lo existente, novedades y exploits (`F5`, doble clic, homóglifos, manipulación de guardados).
3. **Juzgar**: verificación estricta de pruebas en consola, red y suite de tests adaptada al proyecto antes de cualquier veredicto.
4. **Reportar**: correcciones trazadas línea por línea y tests de no regresión añadidos según el stack del proyecto.

[Documentación](https://github.com/Paria-hub/qa-red-team-agent) · [Código fuente](https://github.com/Paria-hub/qa-red-team-agent)

---

### Mi forma de trabajar

- **La prueba mediante la ejecución.** Ninguna funcionalidad se valida sin un build estricto, una suite de tests automatizados adaptada al lenguaje del proyecto (type-checking, tests unitarios, simulaciones) y verificación real en el navegador (`0` errores en consola, `0` 404).
- **Cero confianza en el cliente.** Ningún secreto ni privilegio en el navegador: las cuentas, la telemetría y los permisos (`is_admin`) se verifican en **PostgreSQL** mediante **Row Level Security (RLS)** y funciones **`RPC SECURITY DEFINER`** (`SET search_path = public`).
- **Motor desacoplado y resiliente.** Lógica de negocio pura separada de la UI de React (`worldSim`, `integrityEngine`, `socialFeedEngine`, `saveManager`) con guardados atómicos con rollback y sanitización estricta contra la corrupción de `localStorage`.
- **La IA propone, yo valido.** Desarrollo asistido por IA respaldado por **auditorías QA Red-Team** (detección de exploits económicos, spam, omisiones con `F5`, homóglifos) antes de cada merge a `main` y despliegue en **GitHub Pages**.

---

### Habilidades

<p>
  <img src="https://skillicons.dev/icons?i=ts,react,vite,vitest,js,supabase,postgres,git,html,css&theme=dark" alt="Stack técnico" />
</p>

---

### Estadísticas

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=Paria-hub&show_icons=true&theme=github_dark&bg_color=0d1117&hide_border=true" alt="GitHub Stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Paria-hub&layout=compact&langs_count=6&theme=github_dark&bg_color=0d1117&hide_border=true" alt="Most Used Languages" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Paria-hub&theme=github-dark-blue&background=0d1117&hide_border=true&ring=f0f6fc&fire=e59b2c&currStreakLabel=e59b2c" alt="GitHub Streak" />
</p>

---

### Contacto

¿Una idea, un bug o una pregunta? Escríbeme en Discord: `paria1608`

<img src="./header_bottom.svg" width="100%" alt="" />
