# CFC Autoescola — Sistema de Gestão

Sistema completo de gestão para autoescolas (CFC), construído com Next.js 14 (App Router), TypeScript, Prisma (PostgreSQL) e Tailwind CSS.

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

Requer um banco PostgreSQL (local ou remoto).

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Copie o arquivo de variáveis de ambiente e preencha com a URL do seu Postgres:

   ```bash
   cp .env.example .env
   ```

   `POSTGRES_PRISMA_URL` e `POSTGRES_URL_NON_POOLING` podem apontar para o mesmo banco em desenvolvimento (sem pooler).

3. Aplique as migrações:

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

## Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new) (framework `Next.js` é detectado automaticamente).
2. Na aba **Storage** do projeto, crie um banco **Vercel Postgres** (ou conecte um Neon/Supabase pelo marketplace) e conecte ao projeto — isso preenche `POSTGRES_PRISMA_URL` e `POSTGRES_URL_NON_POOLING` automaticamente.
3. Em **Settings → Environment Variables**, adicione:
   - `AUTH_SECRET` — gere com `openssl rand -base64 32`
   - `NEXTAUTH_URL` — a URL de produção do projeto (ex: `https://seu-projeto.vercel.app`)
4. Faça o deploy. O comando de build (`prisma migrate deploy && next build`) aplica as migrações automaticamente contra o banco de produção.
5. Rode o seed uma vez contra o banco de produção (com o `.env` local apontando para a `POSTGRES_URL_NON_POOLING` de produção): `npm run db:seed`.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router, Server Actions)
- [TypeScript](https://www.typescriptlang.org/)
- [Prisma ORM](https://www.prisma.io/) + PostgreSQL
- [NextAuth.js](https://authjs.dev/) (Credentials Provider)
- [Tailwind CSS](https://tailwindcss.com/)
- [Zod](https://zod.dev/) para validação de formulários

## Scripts

- `npm run dev` — inicia o servidor de desenvolvimento
- `npm run build` — aplica migrações (`prisma migrate deploy`) e gera o build de produção
- `npm run start` — inicia o servidor de produção
- `npm run lint` — verifica lint
- `npm run db:seed` — popula o banco com dados de demonstração
