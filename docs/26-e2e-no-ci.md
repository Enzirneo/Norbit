# 26 — O e2e que o CI chama

`npx nx e2e web-e2e`, o comando do job `e2e` em [`ci.yml`](../.github/workflows/ci.yml), falhava antes de
abrir um navegador:

```
The following tasks do not support parallelism but depend on continuous tasks:
 - web-e2e:e2e -> web:serve:development
```

Ninguém tinha visto, porque o job só roda em PR para `main`, e a suíte vinha sendo executada chamando o
Playwright direto. O próximo release (`dev` está dezenas de commits à frente) estouraria ali.

## A causa

O plugin `@nx/playwright` infere o alvo `e2e` lendo o `webServer` da config e adiciona
`dependsOn: web:serve` (esperando ficar pronto) e `parallelism: false`. O Nx 24 recusa a combinação: uma
tarefa que não aceita paralelismo não pode depender de uma tarefa contínua.

## A correção

São **dois** defeitos, e o segundo só apareceu depois de consertar o primeiro.

### 1. O grafo do Nx (`apps/web-e2e/project.json`)

```json
"e2e": { "dependsOn": [], "cache": false }
```

- **`dependsOn: []`** — quem sobe os servidores é o `webServer` do Playwright, e não o grafo do Nx. Ele sobe
  a **API** também, coisa que o plugin não sabia. Manter a dependência seria pedir ao Nx uma coisa que a
  config já pede melhor.
- **`cache: false`** — o e2e depende de um banco e de um navegador, não só dos arquivos. Com cache ligado,
  uma segunda execução sem nenhum arquivo alterado devolveria "sucesso" sem rodar teste algum, a prova falsa
  que este PR existe para evitar.

### 2. O servidor da web no CI (`playwright.config.mts`)

Com o Nx satisfeito, a suíte rodava e **todo teste falhava por tempo**: 60 s, mais duas repetições, cada um.
O `webServer` usava `serve-static` no CI, e ele **não tem o proxy de `/api`**. Conferido na mão: com a API
na 3000 e o `serve-static` na 4200, `GET :4200/api/agendas` devolvia o `index.html` com 200, e a API
direta devolvia 401. O front nunca alcançava a API.

Agora a web sobe com `web:serve` nos dois ambientes, e a constante `isCI` saiu. O custo é um build de
desenvolvimento no CI, em vez de um de produção servido estático; para a suíte, que testa comportamento e
não o bundle, é aceitável.

> Um sintoma que enganou: a rodada parecia "travada", sem saída. O reporter padrão só imprime no fim, e cada
> teste levava 3 minutos para falhar. Para investigar, use `-- --reporter=list --max-failures=3`.

## O que foi verificado

`CI=true npx nx e2e web-e2e`, o comando do job, numa worktree limpa, com a API e a web subidas pelo próprio
Playwright e as portas 3000 e 4200 sem outro processo:

**196 passed (5,4 min), código de saída 0.**

Uma rodada anterior, com a API de outra worktree ocupando a 3000, foi descartada: o `reuseExistingServer`
teria aproveitado o servidor errado.

O que **não** foi verificado: o job do GitHub em si, que só roda em PR para `main`.
