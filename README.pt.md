<img src="./header_paria.svg" width="100%" alt="PARIA" />

[Français](./README.md) · [English](./README.en.md) · [Español](./README.es.md) · **Português** · [Русский](./README.ru.md)

### 👋 Olá, eu me chamo **Paria**

**AI-Assisted Software Engineer** • **TypeScript / React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 Eu projeto, testo e implanto **simuladores de esports** e **aplicações web tipadas** jogáveis diretamente no navegador — limpas, seguras e verificadas por **auditorias QA Red-Team automatizadas**.

---

### CS2 Life Sim

<a href="https://paria-hub.github.io/cs2-life-sim/">
  <img src="./hero-arena.jpg" width="100%" alt="CS2 Life Sim — Road to Tier 1" />
</a>

**Uma carreira de jogador profissional de Counter-Strike, de 2013 a 2027+, jogável no navegador.**

`480 elencos históricos` · `15 eras` · `5 idiomas` · `60 testes automatizados`

- **Um mundo que vive sem você**: ranking HLTV, transferências da IA (*Butterfly Effect*) e Majors avançam temporada após temporada.
- **Uma carreira completa**: de LANs locais ao Tier 1, com academias (`< 18 anos`), rivalidades, traições e cenários `Função × Mapa` (`MR15` / `MR12`).
- **Apostas, Pick'Em e 𝕏 Pulse**: odds dinâmicas, três formatos de Major (`Classic 16` / `RMR 24` / `VRS 32`) e feed social procedural.
- **Um fim de temporada em cena**: gala do HLTV Awards, vitrine de troféus em Pixel Art e Hall of Fame permanente.

TypeScript estrito, React 18, Vite 6 e Supabase (PostgreSQL + RLS). As regras do jogo são separadas da interface, os privilégios de admin são verificados no servidor e **60 testes automatizados Vitest** cobrem o projeto (`0` warnings de build).

**Próximo passo**: um modo Coach completo (`HoF`), stickers autografados com royalties e um banner dedicado para LAN-ban.

[Jogar](https://paria-hub.github.io/cs2-life-sim/) · [Código-fonte](https://github.com/Paria-hub/cs2-life-sim)

---

### QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
  <img src="./header_nogo.svg" width="100%" alt="NO-GO — QA Red Team Agent" />
</a>

**Um fluxo de auditoria QA que ataca meus projetos antes dos jogadores e emite um veredito `GO` ou `NO-GO`.**

1. **Compreender**: leitura das specs e alterações, identificação de riscos de economia e trapaça.
2. **Atacar**: dupla auditoria Red-Team no código + navegador ao vivo sobre o existente, novidades e exploits (`F5`, duplo clique, homóglifos, adulteração de saves).
3. **Julgar**: verificação estrita das evidências de console, rede e suíte de testes adequada ao projeto antes de qualquer veredito.
4. **Reportar**: correções rastreadas linha por linha e testes de não regressão adicionados conforme a stack do projeto.

[Documentação](https://github.com/Paria-hub/qa-red-team-agent) · [Código-fonte](https://github.com/Paria-hub/qa-red-team-agent)

---

### Como eu trabalho

- **Prova pela execução.** Nenhuma feature é validada sem build estrito, suíte de testes automatizados adaptada à linguagem do projeto (type-checking, testes unitários, simulações) e verificação real no navegador (`0` erros de console, `0` 404).
- **Zero confiança no cliente.** Nenhum segredo ou privilégio no navegador: contas, telemetria e permissões (`is_admin`) são verificados no **PostgreSQL** via **Row Level Security (RLS)** e funções **`RPC SECURITY DEFINER`** (`SET search_path = public`).
- **Motor desacoplado e resiliente.** Lógica de negócio pura separada da UI React (`worldSim`, `integrityEngine`, `socialFeedEngine`, `saveManager`) com saves atômicos com rollback e sanitização estrita contra corrupção do `localStorage`.
- **A IA propõe, eu valido.** Desenvolvimento assistido por IA apoiado por **auditorias QA Red-Team** (detecção de exploits de economia, spam, contornos com `F5`, homóglifos) antes de cada merge na `main` e deploy no **GitHub Pages**.

---

### Habilidades

<p>
  <img src="https://skillicons.dev/icons?i=ts,react,vite,vitest,js,supabase,postgres,git,html,css&theme=dark" alt="Stack técnica" />
</p>

---

### Estatísticas

<p align="center">
  <img height="165" src="https://github-readme-stats.vercel.app/api?username=Paria-hub&show_icons=true&theme=github_dark&bg_color=0d1117&hide_border=true" alt="GitHub Stats" />
  <img height="165" src="https://github-readme-stats.vercel.app/api/top-langs/?username=Paria-hub&layout=compact&langs_count=6&theme=github_dark&bg_color=0d1117&hide_border=true" alt="Most Used Languages" />
</p>

<p align="center">
  <img src="https://streak-stats.demolab.com?user=Paria-hub&theme=github-dark-blue&background=0d1117&hide_border=true&ring=f0f6fc&fire=e59b2c&currStreakLabel=e59b2c" alt="GitHub Streak" />
</p>

---

### Contato

Uma ideia, um bug ou uma dúvida: me mande mensagem no Discord, `paria1608`

<img src="./header_bottom.svg" width="100%" alt="" />
