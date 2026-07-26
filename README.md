# CFC Autoescola — Sistema de Gestão

Sistema completo de gestão para autoescolas (CFC), construído com Next.js 14 (App Router), TypeScript, Prisma (SQLite) e Tailwind CSS.

## Módulos

- **Painel** — visão geral com estatísticas em tempo real (alunos ativos, aulas do dia, pagamentos pendentes/atrasados, exames agendados).
- **Alunos** — cadastro completo (dados pessoais, categoria de CNH pretendida, status da matrícula), com ficha detalhada mostrando aulas, pagamentos e exames do aluno.
- **Instrutores** — cadastro com categorias habilitadas e status.
- **Veículos** — controle de frota (placa, categoria, quilometragem, status/manutenção).
- **Aulas** — agenda de aulas teóricas e práticas, vinculando aluno, instrutor e veículo.
- **Financeiro** — controle de mensalidades e pagamentos (pendente, pago, atrasado), com ação rápida "marcar como pago".
- **Exames** — controle de exames teóricos e práticos com tentativas e resultados.

Autenticação via NextAuth (Credentials) protegendo todas as rotas do sistema.

## Como rodar localmente

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de variáveis de ambiente:

   ```bash
   cp .env.example .env
   ```

3. Crie o banco de dados e aplique as migrações:

   ```bash
   npx prisma migrate dev
   ```

4. Popule o banco com dados de demonstração:

   ```bash
   npm run db:seed
   ```

5. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

6. Acesse [http://localhost:3000](http://localhost:3000) e entre com:

   - **E-mail:** `admin@autoescola.com`
   - **Senha:** `123456`

## Stack

- [Next.js 14](https://nextjs.org/) (App Router, Server Actions)
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma ORM](https://www.prisma.io/) + SQLite
- [NextAuth.js](https://authjs.dev/) (Credentials Provider)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zod](https://zod.dev/) para validação de formulários

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — inicia o servidor de produção
- `npm run lint` — verifica lint
- `npm run db:seed` — popula o banco com dados de demonstração
