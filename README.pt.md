<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/paria-dark.svg">
  <img src="./assets/paria-light.svg" width="100%" alt="Paria">
</picture>

[English](https://github.com/Paria-hub) · [Français](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.fr.md) · [Español](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.es.md) · **Português** · [Deutsch](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.de.md) · [Русский](https://github.com/Paria-hub/Paria-hub/blob/HEAD/README.ru.md)

### 👋 Olá, eu me chamo **Paria**

**AI-Assisted Software Engineer** • **TypeScript / JavaScript / HTML / CSS / PLpgSQL / C++ / C# / Python / PowerShell / Markdown** • **Unreal Engine 5 / Unity / Blender** • **React 18 / Vite 6** • **Supabase (PostgreSQL + RLS)**

🎮 Eu projeto, testo e implanto **simuladores de esports** e **aplicações web tipadas** jogáveis diretamente no navegador — limpas, seguras e verificadas por **auditorias QA Red-Team automatizadas**.

🕹️ Novo: **[Promptcade](https://github.com/Paria-hub/promptcade)**, um **agente de IA** que transforma uma ideia simples de jogo em um prompt técnico preciso para Unity, Unreal, Blender, Roblox, Godot e a web.

🔧 Novo: **[Respec](https://github.com/Paria-hub/respec)**, um **kit de IA que economiza tokens** para **remasterizar** e **recompilar estaticamente** jogos legais — feito em simbiose com **[Freebuff](https://github.com/CodebuffAI/freebuff)**, Claude Code, Codex, Cursor, Gemini CLI, Windsurf e GitHub Copilot.

## CS2 Life Sim

<p><a href="https://paria-hub.github.io/cs2-life-sim/?lang=pt">
  <img src="./assets/cs2-or.jpg" width="100%" alt="Uma equipe diante de um troféu em uma arena de esports">
</a></p>

**Uma carreira de jogador profissional de Counter-Strike, de 2013 a 2027, jogável no navegador.**

**480** elencos históricos · **8** eras iniciais · **6** idiomas · testes automatizados (CI)

- **Um mundo que segue sem você**: ranking, transferências e Majors avançam temporada após temporada
- **Uma carreira completa**: das LANs locais ao Tier 1, com academias, rivalidades e traições
- **Apostas e Pick'Em**: odds dinâmicas e três formatos de Major
- **Um fim de temporada com gala**: os HLTV Awards e uma vitrine de troféus

TypeScript estrito, React e Supabase. As regras do jogo ficam separadas da interface, as permissões são verificadas no servidor e testes automatizados cobrem o projeto.

**Próximos passos**: um verdadeiro modo Coach, stickers autografados e entrevistas pós-jogo.

[**Jogar**](https://paria-hub.github.io/cs2-life-sim/?lang=pt) · [Código-fonte](https://github.com/Paria-hub/cs2-life-sim)

## QA Red Team Agent

<a href="https://github.com/Paria-hub/qa-red-team-agent">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/nogo-dark.svg">
  <img src="./assets/nogo-light.svg" width="100%" alt="NO-GO">
</picture>
</a>

**Um agente de QA que ataca um jogo antes dos jogadores e depois dá um veredito GO ou NO-GO.**

1. **Entender**: identifica o motor, a linguagem e as ferramentas de teste do projeto e mapeia os riscos
2. **Atacar**: de 1 a 6 agentes testam o que já existe, as novidades e os pontos fracos, com os comandos do projeto
3. **Julgar**: um novo agente refaz a auditoria; sem prova de execução, nada é aprovado
4. **Relatar**: um relatório claro e uma memória de bugs para a próxima vez

**Pensado para se adaptar ao seu projeto:** TypeScript, Python, C#, Rust, Go, Java, Unity, Godot, etc.

Markdown e JavaScript, sem dependências, compatível com qualquer modelo de IA. Nada começa sem autorização humana.

[**Documentação**](https://github.com/Paria-hub/qa-red-team-agent) · [Código-fonte](https://github.com/Paria-hub/qa-red-team-agent)

## Promptcade

<a href="https://github.com/Paria-hub/promptcade">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/prompt-dark.svg">
  <img src="./assets/prompt-light.svg" width="100%" alt="Promptcade">
</picture>
</a>

**Um agente que transforma uma ideia simples de jogo em um prompt técnico preciso.**

1. **Entender**: você descreve a ideia com palavras simples e ele encontra os termos profissionais
2. **Escolher**: mantém só as palavras-chave adequadas ao motor, ao estilo e a um dos 5 níveis de detalhe
3. **Escrever**: um prompt pronto para copiar, com valores e critérios para verificar o resultado
4. **Acompanhar**: uma memória por projeto e um registro escrito do que você aprova
5. **Estruturar**: um guia de código limpo e arquitetura, para que outros desenvolvedores possam ler, entender e entrar no projeto

**Novo:** o comando `/promptcade architecture` avalia um projeto em quatro níveis, de compartilhável a estúdio. Ele cobre os headers C++, as pastas, a documentação e o Makefile, com modelos prontos para preencher. Por enquanto, ele é feito para Unreal Engine e C++; os outros motores chegarão nas próximas atualizações.

**Compatível com:** Unity, Unreal, Blender, Roblox, Godot e a web

Mais de 2.900 palavras-chave em inglês, explicadas em francês ou inglês (à escolha), e 250 recursos gratuitos com suas licenças. Primeira versão, ainda a ser testada a fundo.

[**Documentação**](https://github.com/Paria-hub/promptcade) · [Código-fonte](https://github.com/Paria-hub/promptcade)

## Respec

<a href="https://github.com/Paria-hub/respec">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/respec-dark.svg">
  <img src="./assets/respec-light.svg" width="100%" alt="Respec">
</picture>
</a>

**Um kit que economiza tokens e guia iniciantes para remasterizar e recompilar estaticamente jogos legais.**

1. **Triagem**: identifica formato, hash SHA-256, API gráfica e ferramentas instaladas (`triage.ps1` / `triage.sh`)
2. **Isolar**: instalação estrita `--mode recomp` vs `--mode remaster` (**0 vazamento cruzado**) para não gastar tokens no caminho errado
3. **Automatizar**: ciclo limitado `Build → Boot → Log → Revert` (`auto-loop.ps1` / `.sh`), diff Golden Oracle (`oracle-diff.py`), verificação visual (`frame-check.py`) e receitas SDK compartilhadas
4. **Remasterizar seguro**: `_backup/` + `RESTORE_ORIGINAL` em 1 clique, lote piloto de texturas (`chaiNNer` / `Upscayl`) e preset ReShade fiel
5. **Em simbiose**: feito para **[Freebuff](https://github.com/CodebuffAI/freebuff)** (CLI gratuito ilimitado), Claude Code, Codex, Gemini CLI, Antigravity, Cursor, Windsurf, GitHub Copilot e chats web

Instalador sem dependências (`node install.js`), verificação de ferramentas em um comando (`check-toolchain.ps1` / `.sh`), verificado por CI, apenas arquivos legais próprios (BYO).

[**Documentação**](https://github.com/Paria-hub/respec) · [Código-fonte](https://github.com/Paria-hub/respec)

## Redline

<a href="https://github.com/Paria-hub/redline-agent">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/redline-dark.svg">
  <img src="./assets/redline-light.svg" width="100%" alt="Redline">
</picture>
</a>

**Um agente de revisão de código multinível baseado nos padrões da indústria, com foco em Lua/Luau e perfil Promptcade opcional.**

1. **5 níveis de revisão**: de `1 · Leve` (< 30 linhas) até `5 · Max` (equipe + juiz independente)
2. **Padrões da indústria**: `google/eng-practices`, `OWASP/CheatSheetSeries`, `clean-code`, `Conventional Comments`, `pr-agent` e `semgrep`
3. **Foco em Lua/Luau**: checklist dedicado para Lua 5.1–5.4, Roblox Luau, FiveM, LÖVE2D e Neovim (globais, `#t`, `table.remove`, autoridade do servidor, SQL, `pcall`, vazamentos `:Connect`)
4. **Duplo perfil**: autônomo (`standard`, sem Promptcade) ou com regras Promptcade (`promptcade`)
5. **Dois formatos + Exame**: `PRO` ou `FÁCIL` progressivo (5 níveis), instalador sem dependências (`node install.js`) e exame Lua (8 bugs ocultos, 3 armadilhas)

[**Documentação**](https://github.com/Paria-hub/redline-agent) · [Código-fonte](https://github.com/Paria-hub/redline-agent)

## Como eu trabalho

- **A prova primeiro.** Um teste sem registro de execução não conta.
- **Nada sensível no cliente.** As permissões são verificadas pelo banco de dados.
- **A IA propõe, eu decido.** Revisão de código e testes antes de cada publicação.

## Competências

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-dark.svg">
  <img src="./assets/stack-light.svg" width="100%" alt="TypeScript, React, Vite, Vitest, Node.js, Supabase, PostgreSQL, GitHub Actions, Git, HTML, CSS, JavaScript, C++, C#, Python, PowerShell, Unreal Engine, Unity, Blender, Roblox">
</picture>

## Estatísticas

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/langs-pt-dark.svg">
    <img height="205" src="./assets/langs-pt-light.svg" alt="Linguagens mais usadas (%)">
  </picture>
</p>

## Contato

Uma ideia, um bug ou uma pergunta? Fale comigo no Discord: `paria1608`

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/fin-dark.svg">
  <img src="./assets/fin-light.svg" width="100%" alt="">
</picture>
