# HotWheels Catalog & Reservation System

Este é um sistema de catálogo de miniaturas HotWheels com reservas e painel administrativo, construído com Next.js (App Router), Vanilla CSS, e Supabase (com rigoroso Row-Level Security).

## Padrões de Arquitetura

1. **Autenticação Server-Side**: Todas as sessões administrativas são mantidas via cookies restritos (`HttpOnly`, `Secure`, `SameSite=Strict`).
2. **Database & RLS**: O banco de dados (PostgreSQL/Supabase) possui políticas RLS em todas as tabelas. Dados de catálogo têm leitura pública, enquanto edição de produtos e baixa de reservas são restritas a contas de admin autenticadas.
3. **Motion Principles**: A interface de usuário favorece lazy-loading, skeleton loaders e transições fluidas, evitando bibliotecas CSS puramente utilitárias (Tailwind) conforme as instruções do projeto, priorizando Vanilla CSS e CSS Modules.
4. **Sem Comentários Explicativos no Código**: Os blocos de código neste projeto seguem a regra estrita de não possuir comentários. Todo o código gerado deve ser auto-explicativo. A documentação reside primariamente neste arquivo README e nas issues do GitHub.

## Governança e Workflow de Git

Este repositório adota regras estritas de governança e controle de versão:

### Issues
Absolutamente todas as tarefas, melhorias, bugs ou novas features devem possuir uma **Issue** correspondente no GitHub antes de iniciar o desenvolvimento.

### Branches
- Use o padrão de nomenclatura: `feature/numero-issue-descricao`, `bugfix/numero-issue-descricao`.
- Nunca faça commits diretos na branch principal (`main` ou `master`).

### Pull Requests (Deploy via PRs)
Todo código deve ser mesclado por meio de um Pull Request (PR).
- A descrição do PR deve, obrigatoriamente, referenciar a issue em que está trabalhando (exemplo: `Closes #12`).
- PRs dispararão processos automatizados (CI) para validar:
  - Commitlint
  - Knip (Detecção de código não utilizado)
  - Biome (Linting e Formatação)
  - Testes Unitários e Codecov
  - Stryker (Testes de Mutação)

### Commits
Seguimos a especificação Conventional Commits. O uso de Commitlint via Husky bloqueará commits mal formatados na máquina local do desenvolvedor.
Exemplos válidos:
- `feat: adiciona componente de skeleton loading para produtos`
- `fix: corrige validacao de login no painel`
- `chore: atualiza dependencias de build`

## Scripts de Qualidade

- `npm run lint`: Checagem e formatação via Biome.
- `npm run knip`: Varredura por arquivos ou dependências não utilizados.
- `npm run test:unit`: Rodar Vitest.
- `npm run test:e2e`: Rodar Playwright.
- `npm run test:mutation`: Executar análise de mutação via Stryker.
