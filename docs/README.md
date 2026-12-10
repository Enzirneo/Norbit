# Norbit — Documentação de Planejamento

Agenda compartilhada, bonita e customizável. Este diretório contém o planejamento
completo do projeto, decidido antes da primeira linha de código de produto.

## Índice

| Documento                                               | Conteúdo                                                                    |
| ------------------------------------------------------- | --------------------------------------------------------------------------- |
| [01 — Visão e Escopo](01-visao-e-escopo.md)             | O que o Norbit é, para quem, o que entra no MVP e o que fica fora           |
| [02 — Arquitetura](02-arquitetura.md)                   | Stack, monorepo, camadas, Docker, autenticação, tempo real                  |
| [03 — Modelo de Dados](03-modelo-de-dados.md)           | Entidades, relações, decisões de modelagem, índices                         |
| [04 — Design System](04-design-system.md)               | Tema orbital, tokens, customização por usuário, motion                      |
| [05 — Roadmap](05-roadmap.md)                           | Fases de execução, ordem de implementação, critérios de pronto              |
| [06 — Fluxo de Trabalho](06-fluxo-de-trabalho.md)       | Branches, commits, PRs, CI, TDD e Clean Code                                |
| [07 — Autenticação](07-autenticacao.md)                 | Tokens, rotação, detecção de reúso, senhas e o que foi verificado           |
| [08 — Recorrência](08-recorrencia.md)                   | Fuso horário, RRULE, expansão e as políticas de cada caso difícil           |
| [09 — Agendas e Eventos](09-agendas-e-eventos.md)       | Matriz de permissões, dia inteiro, consulta por intervalo, rotas            |
| [10 — Tarefas](10-tarefas.md)                           | Ordenação fracionária, subtarefas de um nível, prazo e conclusão            |
| [11 — Visão de mês](11-visao-de-mes.md)                 | A grade, as barras de vários dias, e o e2e que passou a existir             |
| [12 — Formulário de evento](12-formulario-de-evento.md) | Criar e editar pela tela, e os seis defeitos que o e2e achou                |
| [13 — Semana e dia](13-visao-de-semana-e-dia.md)        | Grade de horas, linha de agora, eventos simultâneos lado a lado             |
| [14 — Preferências](14-preferencias.md)                 | Acento derivado por contraste, densidade, visão padrão, agenda escondida    |
| [15 — Recuperação de senha](15-recuperacao-de-senha.md) | Link de uso único por e-mail, hash no banco, sessões encerradas             |
| [16 — Perfil](16-perfil.md)                             | Nome, handle e fuso; avatar de iniciais; o que ficou de fora e por quê      |
| [17 — Limite de frequência](17-limite-de-frequencia.md) | Janela deslizante por IP e por e-mail, 429 com Retry-After, teto de memória |
| [18 — Convites](18-convites.md)                         | Por e-mail ou link, hash no banco, aceite idempotente, corrida no banco     |
| [19 — Trocar a senha](19-troca-de-senha.md)             | Senha atual como prova, outros aparelhos derrubados, limite por IP          |
| [20 — Aparelhos conectados](20-sessoes-ativas.md)       | Aparelho = família de sessões, o atual protegido, 404 para o que não é seu  |
| [21 — Apagar a conta](21-apagar-conta.md)               | Anonimiza em vez de apagar a linha, pede a senha, barra dono de agenda      |
| [22 — Trocar o e-mail](22-troca-de-email.md)            | Dois passos, link ao endereço novo, resposta uniforme, sessões derrubadas   |
| [23 — Arrastar eventos](23-arrastar-eventos.md)         | Mover e redimensionar na grade, deslocamento em tempo decorrido, só esta    |
| [24 — A lua](24-lua.md)                                 | Fase pelo mês sinódico, orientação por hemisfério, desenho em SVG           |
| [26 — O e2e no CI](26-e2e-no-ci.md)                     | Dois defeitos no `nx e2e` do CI: paralelismo e proxy de `/api`              |

## Estado atual

**Fase 2 em andamento.** Monorepo de pé, banco criado, autenticação de ponta a ponta, o
**motor de recorrência**, a **API inteira do núcleo** (agendas, membros, eventos com
recorrência, tarefas com ordenação manual) e a **primeira tela com dado de verdade**: a
visão de mês.

**Dá para usar**: três visões (mês, semana e dia), com linha de agora, e criar, editar e
excluir evento pela tela — inclusive as três operações de uma série recorrente — e
**preferências por conta** (cor de destaque, densidade, visão padrão, início da semana).
Falta da
Fase 2 a lista de próximos, o arrastar para criar e a paleta de comandos. Da Fase 1, o perfil e a
recuperação de senha.

Ver o [roadmap](05-roadmap.md), a [autenticação](07-autenticacao.md), a
[recorrência](08-recorrencia.md), as [agendas e eventos](09-agendas-e-eventos.md), as
[tarefas](10-tarefas.md), a [visão de mês](11-visao-de-mes.md), o
[formulário de evento](12-formulario-de-evento.md) e as
[visões de semana e dia](13-visao-de-semana-e-dia.md) as
[preferências](14-preferencias.md) a
[recuperação de senha](15-recuperacao-de-senha.md) o
[perfil](16-perfil.md) o
[limite de frequência](17-limite-de-frequencia.md) e os
[convites](18-convites.md).

Para abrir a aplicação com dados: `docker compose up -d && npm run db:seed`, depois
`npx nx run-many -t serve` e entrar com `enzo@norbit.dev` / `norbit123`.

```bash
docker compose up -d
npx nx run-many -t serve        # api em :3000, web em :4200
```

```
norbit/
├─ apps/
│  ├─ web/            Angular 22 + Tailwind 4
│  ├─ api/            NestJS 11
│  └─ web-e2e/        Playwright
├─ libs/
│  ├─ domain/         regras puras: recorrência, permissões, conflitos
│  ├─ contracts/      DTOs e schemas compartilhados
│  ├─ db/             Prisma Client e PrismaService — só a api alcança
│  └─ design-tokens/  tokens em TS, com o CSS derivado deles
├─ prisma/            schema, migration e seed
├─ tools/             gerador de tokens
└─ docs/              este planejamento
```

Comandos:

```bash
docker compose up -d           # Postgres, Redis, Adminer, Mailpit
npm install
npm run db:generate            # Prisma Client
npm run db:migrate             # aplica a migration
npm run db:seed                # dados de desenvolvimento
npm run tokens:build           # regera o CSS dos design tokens
npx nx run-many -t serve       # sobe web e api
npx nx affected -t lint test   # o que a sua mudança atingiu
```

Fora do versionamento, por decisão: `anthropic-model-router/` é ferramenta interna de
apoio ao desenvolvimento, não faz parte do produto, e está no `.gitignore`.

## Decisões já fechadas

- **Front-end:** Angular, com visual construído à mão em Tailwind + GSAP. React e Next
  estão descartados; os dois são runtimes concorrentes do Angular e não coexistem na
  mesma aplicação
- **Back-end:** NestJS, no mesmo monorepo
- **Banco:** PostgreSQL, rodando em Docker no ambiente local
- **Fluxo:** `feat/*` → `dev` (homologação) → `main` (produção), sempre via PR
- **Qualidade:** TDD obrigatório em `libs/domain` e em toda correção de bug; limites de
  Clean Code aplicados pelo ESLint, não por disciplina
- **Hospedagem:** decisão postergada deliberadamente; a arquitetura não depende dela
- **Mobile:** PWA instalável primeiro, Capacitor (APK Android / build iOS) depois
