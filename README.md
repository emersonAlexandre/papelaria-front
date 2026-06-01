# Papelaria — Frontend

Interface web do sistema de gestão de vendas e comissões, desenvolvida com **React + Vite** e estilizada com **CSS Modules** seguindo o design system oficial do projeto.

---

## Sumário

- [Visão geral](#visão-geral)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação e execução](#instalação-e-execução)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Rotas da aplicação](#rotas-da-aplicação)
- [Design System](#design-system)
- [Scripts disponíveis](#scripts-disponíveis)
- [Testes](#testes)
- [Decisões de arquitetura](#decisões-de-arquitetura)
- [Convenções de Git](#convenções-de-git)
- [Plano de melhorias futuras](#plano-de-melhorias-futuras)

---

## Visão geral

A interface permite:

- **Listar vendas** registradas com expansão inline de itens (produtos, quantidades, preços e comissões por item).
- **Cadastrar e editar vendas** em página dedicada com dois painéis: seleção de produtos à esquerda e dados da venda à direita.
- **Remover vendas** com modal de confirmação.
- **Gerar relatório de comissões** por período, exibindo totais por vendedor.

A comunicação com o backend é feita exclusivamente via REST API (Django). O frontend nunca acessa o banco de dados diretamente.

---

## Tecnologias

| Categoria      | Tecnologia |
|----------------|------------|
| Framework      | React 18 |
| Build tool     | Vite 5 |
| Roteamento     | React Router v6 |
| HTTP           | Axios |
| Ícones         | lucide-react |
| Notificações   | react-hot-toast |
| Estilos        | CSS Modules (sem libs de componentes) |
| Tipografia     | Roboto (Google Fonts) |
| Testes         | Vitest, Testing Library |

---

## Pré-requisitos

- **Node.js** 20+
- **npm** 10+
- Backend Django rodando em `http://localhost:8000`

---

## Instalação e execução

```bash
# 1. Entrar na pasta
cd frontend

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env
# Edite VITE_API_BASE_URL se o backend estiver em porta diferente

# 4. Iniciar servidor de desenvolvimento
npm run dev
```

Frontend disponível em: **http://localhost:5173**

---

## Variáveis de ambiente

| Variável | Padrão | Descrição |
|----------|--------|-----------|
| `VITE_API_BASE_URL` | `/api` | URL base da REST API do backend |

---

## Estrutura do projeto

```
frontend/
├── public/
│   ├── icons/                  # Ícones SVG do design system
│   │   ├── bars.svg            # Hamburger menu
│   │   ├── cash-register.svg   # Ícone Vendas (menu)
│   │   ├── calculator.svg      # Ícone Comissões (menu)
│   │   ├── edit.svg            # Ação editar (tabela)
│   │   └── trash.svg           # Ação remover (tabela)
│   └── logo-placeholder.png    # Logo da aplicação
│
├── papelaria-vendas-comiss-es-design-system/
│   └── project/                # Design system oficial (tokens, previews, UI kit)
│       ├── colors_and_type.css # Tokens de cor e tipografia
│       ├── preview/            # HTMLs de preview de cada componente
│       └── ui_kits/papelaria/  # Implementação de referência (components, screens, shell)
│
└── src/
    ├── api/
    │   └── index.js            # Todas as chamadas HTTP centralizadas (Axios)
    │
    ├── components/
    │   ├── layout/
    │   │   ├── AppLayout.jsx         # TopBar + drawer menu + Outlet context
    │   │   └── AppLayout.module.css
    │   │
    │   └── ui/
    │       ├── Button.jsx / .module.css      # Variantes: primary, secondary, ghost
    │       ├── Field.jsx / .module.css       # Input, label e mensagens de erro
    │       ├── Misc.jsx / .module.css        # EmptyState, LoadingSpinner
    │       ├── Modal.jsx / .module.css       # Modal genérico (sm/md/lg/xl)
    │       ├── Pagination.jsx / .module.css  # Paginação de listagens
    │       └── Table.jsx / .module.css       # Table, Th, Td, Tr
    │
    ├── hooks/
    │   └── usePaginated.js     # Hook de listagem paginada com fetch e estado
    │
    ├── pages/
    │   ├── Sales/
    │   │   ├── index.jsx       # Lista de vendas + linha expansível de itens
    │   │   └── Sales.module.css
    │   │
    │   ├── SalesCadastro/
    │   │   ├── index.jsx       # Página criar / editar venda (dois painéis)
    │   │   └── SalesCadastro.module.css
    │   │
    │   └── Commissions/
    │       ├── index.jsx       # Relatório de comissões por período
    │       └── Commissions.module.css
    │
    ├── utils/
    │   └── format.js           # formatCurrency, formatDatetime, toISODate
    │
    ├── test/
    │   ├── setup.js
    │   ├── format.test.js
    │   ├── Button.test.jsx
    │   ├── Modal.test.jsx
    │   └── commission.test.js
    │
    ├── App.jsx                 # Definição de rotas
    ├── index.css               # Design tokens globais (CSS custom properties)
    └── main.jsx                # Entry point React
```

---

## Rotas da aplicação

| Rota | Página | Título no TopBar |
|------|--------|------------------|
| `/vendas` | Lista de vendas | Vendas |
| `/vendas/nova` | Cadastro de venda | Nova Venda |
| `/vendas/editar/:id` | Edição de venda | Alterar Venda — N° {NF} |
| `/comissoes` | Relatório de comissões | Comissões |

O título do TopBar é determinado dinamicamente pela rota em `AppLayout`. Na tela de edição, o número da nota fiscal é injetado via `useOutletContext` assim que os dados da venda são carregados.

---

## Design System

O projeto segue o design system oficial `papelaria-vendas-comiss-es-design-system`, localizado em `papelaria-vendas-comiss-es-design-system/project/`. Os tokens são a fonte de verdade para qualquer decisão visual.

### Paleta principal

| Token | Valor | Uso |
|-------|-------|-----|
| `--petrol-700` | `#00585E` | Cor primária — títulos, botões, links |
| `--petrol-500` | `#2B7D83` | Teal secundário — "Ver itens", ícones do menu |
| `--green-600` | `#198459` | Botões fill/confirm (modais) |
| `--green-700` | `#108158` | Focus de inputs |
| `--red-600` | `#BE0000` | Ícone lixeira / ações destrutivas |
| `--surface-50` | `#F8F8F8` | Fundo das páginas |
| `--surface-100` | `#F2F2F2` | Fundo do drawer menu |
| `--surface-150` | `#F0F0F0` | Fundo do TopBar |

### Tipografia

- **Fonte:** Roboto (400 / 500 / 700 / 800 / 900) via Google Fonts
- **Escala:** 32px (display/topbar), 24px (h2 de seção), 16px (corpo/tabela), 15px (inputs/labels)

### Radii

| Token | Valor | Onde |
|-------|-------|------|
| `--radius-sm` | `3px` | Botões, inputs, table action buttons |
| `--radius-md` | `4px` | Modais, botões de modal |
| `--radius-lg` | `6px` | Selects |

### Layout

- **TopBar:** altura 87px, `#F0F0F0`, shadow `0 4px 4px 0 rgba(0,0,0,0.12)`
- **Menu:** drawer deslizável (não sidebar fixa), largura 273px, sobreposição com overlay `rgba(0,0,0,0.28)`
- **Conteúdo:** padding padrão `34px 48px`

### Variantes de botão

| Variante | Estilo | Uso |
|----------|--------|-----|
| `primary` | `#00585E` fill, branco, radius 3px | CTA principal ("Inserir nova Venda") |
| `secondary` | Outline `#00585E`, texto `#198459`, radius 4px | Cancelar / "Não" |
| `fill` | `#198459` fill, branco, radius 4px | Confirmar em modal / "Sim" |
| `ghost` | Transparente, texto `#42474A` | Ações secundárias |

---

## Scripts disponíveis

```bash
npm run dev       # Servidor de desenvolvimento com HMR
npm run build     # Build de produção (dist/)
npm run preview   # Previsualizar build de produção
npm test          # Executar testes unitários
npm run test:watch # Testes em modo watch
```

---

## Testes

```bash
cd frontend
npm test
```

Cobertura inclui:

- `test/format.test.js` — utilitários `formatCurrency`, `formatDatetime`, `toISODate`
- `test/Button.test.jsx` — renderização e variantes do componente Button
- `test/Modal.test.jsx` — abertura, fechamento e tecla Escape do Modal
- `test/commission.test.js` — lógica de cálculo de comissão (clamping)

---

## Decisões de arquitetura

### Separação de responsabilidades

- **`api/index.js`**: toda comunicação HTTP está centralizada. Nenhuma página chama Axios diretamente. Isso facilita mock em testes e troca de baseURL.
- **`hooks/usePaginated`**: a lógica de paginação, loading e re-fetch é isolada em um hook reutilizado pelas páginas de listagem.
- **`utils/format.js`**: funções puras e testáveis. Nenhum componente formata dados diretamente.
- **`components/ui/`**: componentes sem lógica de negócio. Recebem dados via props e disparam callbacks — zero conhecimento de domínio.

### CSS Modules sem bibliotecas

O projeto deliberadamente não usa MUI, Ant Design ou Tailwind. Todo estilo é CSS Modules local, seguindo os tokens definidos em `index.css`. Isso garante aderência ao design system e zero conflito de estilos globais.

### Outlet Context para título dinâmico

O `AppLayout` expõe `{ setPageTitle }` via `<Outlet context>`. Páginas que precisam customizar o título do TopBar (ex: edição de venda mostrando o número da NF) chamam `setPageTitle` após carregar os dados. O override é resetado automaticamente via `useEffect` ao trocar de rota.

### Linha expansível na tabela de vendas

Clicar em "Ver itens" não abre modal — expande uma linha `<tr>` diretamente abaixo da linha clicada, com grid de 6 colunas (Produtos/Serviço, Quantidade, Preço unitário, Total, % Comissão, Comissão) e rodapé de totais. Os dados são carregados sob demanda e cacheados em memória durante a sessão (`itemsCache` no estado da página).

### Página dedicada para cadastro/edição

Inserir e editar venda são rotas separadas (`/vendas/nova`, `/vendas/editar/:id`), não modais. O layout segue o design system: painel esquerdo (produtos) + divisor vertical + painel direito (dados da venda + total + ações), tudo em uma única tela.

---

## Convenções de Git

### Estratégia de branches

```
main          → código estável, sempre deployável
develop       → integração contínua das features
feature/*     → nova funcionalidade (ex: feature/sales-list)
fix/*         → correção de bug (ex: fix/commission-filter)
chore/*       → tarefas de infraestrutura (ex: chore/vite-config)
style/*       → ajustes visuais / design system (ex: style/topbar-layout)
```

### Padrão de commits (Conventional Commits)

Formato: `tipo(escopo): descrição curta no imperativo`

| Tipo | Quando usar |
|------|-------------|
| `feat` | Nova funcionalidade ou página |
| `fix` | Correção de bug |
| `style` | Ajuste visual, CSS, design system (sem lógica) |
| `refactor` | Refatoração sem mudança de comportamento |
| `test` | Adição ou correção de testes |
| `docs` | Documentação |
| `chore` | Configuração, dependências, assets |

### Exemplos aplicados a este projeto

```
feat(frontend): scaffold React app with Vite, routing and design system
feat(frontend): add reusable UI components (Button, Modal, Table, Field)
feat(frontend): add AppLayout with TopBar and sliding drawer navigation
feat(sales): add sales list page with inline expandable items row
feat(sales): add sales cadastro page with two-panel layout
feat(commissions): add commission report page with period filter
style(frontend): apply official design system tokens (Roboto, petrol palette)
chore(frontend): add design system SVG icons and logo to public/
test(frontend): add unit tests for format utils, Button and Modal
docs(frontend): add README with setup, architecture and design system reference
```

### Boas práticas adotadas

- Cada commit altera **uma única responsabilidade** (atômico)
- Mensagens no **imperativo** ("add", "fix", "update" — não "added", "fixed")
- Nunca commitar diretamente na `main` — sempre via Pull Request
- PRs pequenos e focados, mais fáceis de revisar
- `.gitignore` configurado para não versionar `.env`, `node_modules`, `dist/`

---

## Plano de melhorias futuras

1. **Autenticação JWT** — tela de login, proteção de rotas e renovação automática de token.
2. **Busca e filtros na listagem de vendas** — filtro por período, cliente e vendedor (atualmente sem filtro ativo).
3. **CRUD de Produtos, Clientes e Vendedores** — telas dedicadas (hoje disponíveis apenas via Django Admin).
4. **TypeScript** — migração gradual para melhor segurança de tipos e autocompletar.
5. **Testes E2E** — cobertura com Playwright para os fluxos críticos (cadastrar venda, gerar relatório).
6. **Cobertura de testes mais ampla** — testes de integração para `usePaginated`, páginas e fluxo de formulário.
7. **Exportação de relatório** — download do relatório de comissões em CSV ou PDF.
8. **Paginação na tela de Comissões** — caso o volume de vendedores cresça.
9. **Responsividade** — adaptar layout de dois painéis para telas menores (tablet/mobile).
10. **Dashboard** — tela inicial com métricas resumidas (total de vendas no mês, ranking de vendedores, comissões a pagar).
