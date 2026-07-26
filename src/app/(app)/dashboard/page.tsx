import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/ui/card";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  STATUS_AULA_LABELS,
  STATUS_AULA_COLORS,
  STATUS_PAGAMENTO_COLORS,
  STATUS_PAGAMENTO_LABELS,
} from "@/lib/constants";
import { formatCurrency, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function endOfToday() {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d;
}

export default async function DashboardPage() {
  const [
    alunosAtivos,
    aulasHoje,
    pagamentosPendentes,
    pagamentosAtrasados,
    examesAgendados,
    proximasAulas,
    pagamentosEmAberto,
    frotaAtiva,
    instrutoresAtivos,
  ] = await Promise.all([
    prisma.aluno.count({ where: { status: "ATIVO" } }),
    prisma.aula.count({
      where: { data: { gte: startOfToday(), lte: endOfToday() }, status: "AGENDADA" },
    }),
    prisma.pagamento.count({ where: { status: "PENDENTE" } }),
    prisma.pagamento.aggregate({
      where: { status: "ATRASADO" },
      _sum: { valor: true },
      _count: true,
    }),
    prisma.exame.count({ where: { resultado: "AGENDADO" } }),
    prisma.aula.findMany({
      where: { data: { gte: startOfToday() }, status: "AGENDADA" },
      orderBy: { data: "asc" },
      take: 6,
      include: { aluno: true, instrutor: true },
    }),
    prisma.pagamento.findMany({
      where: { status: { in: ["PENDENTE", "ATRASADO"] } },
      orderBy: { dataVencimento: "asc" },
      take: 6,
      include: { aluno: true },
    }),
    prisma.veiculo.count({ where: { status: "ATIVO" } }),
    prisma.instrutor.count({ where: { status: "ATIVO" } }),
  ]);

  return (
    <div>
      <PageHeader title="Painel geral" description="Visão geral da autoescola em tempo real" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Alunos ativos" value={alunosAtivos} icon="🎓" />
        <StatCard label="Aulas hoje" value={aulasHoje} icon="📅" accent="bg-indigo-100 dark:bg-indigo-900/40" />
        <StatCard
          label="Pagamentos pendentes"
          value={pagamentosPendentes}
          icon="⏳"
          accent="bg-amber-100 dark:bg-amber-900/40"
        />
        <StatCard
          label="Em atraso"
          value={`${pagamentosAtrasados._count} (${formatCurrency(pagamentosAtrasados._sum.valor ?? 0)})`}
          icon="⚠️"
          accent="bg-red-100 dark:bg-red-900/40"
        />
        <StatCard label="Exames agendados" value={examesAgendados} icon="📝" accent="bg-purple-100 dark:bg-purple-900/40" />
        <StatCard label="Instrutores ativos" value={instrutoresAtivos} icon="🧑‍🏫" accent="bg-emerald-100 dark:bg-emerald-900/40" />
        <StatCard label="Veículos ativos" value={frotaAtiva} icon="🚗" accent="bg-sky-100 dark:bg-sky-900/40" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Próximas aulas</h2>
            <Link href="/aulas" className="text-sm text-blue-600 hover:underline">
              Ver todas
            </Link>
          </div>
          {proximasAulas.length === 0 ? (
            <p className="text-sm text-gray-500">Nenhuma aula agendada.</p>
          ) : (
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              {proximasAulas.map((aula) => (
                <li key={aula.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{aula.aluno.nome}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {formatDate(aula.data)} · {aula.horaInicio}–{aula.horaFim} · {aula.instrutor.nome}
                    </p>
                  </div>
                  <Badge className={STATUS_AULA_COLORS[aula.status as keyof typeof STATUS_AULA_COLORS]}>
                    {STATUS_AULA_LABELS[aula.status as keyof typeof STATUS_AULA_LABELS]}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Pagamentos a receber</h2>
            <Link href="/financeiro" className="text-sm text-blue-600 hover:underline">
              Ver todos
            </Link>
          </div>
          {pagamentosEmAberto.length === 0 ? (
            <p className="text-sm text-gray-500">Nenhum pagamento em aberto.</p>
          ) : (
            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
              {pagamentosEmAberto.map((pagamento) => (
                <li key={pagamento.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{pagamento.aluno.nome}</p>
                    <p className="text-xs text-gray-500 truncate">
                      {pagamento.descricao} · Vence em {formatDate(pagamento.dataVencimento)}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold">{formatCurrency(pagamento.valor)}</p>
                    <Badge className={STATUS_PAGAMENTO_COLORS[pagamento.status as keyof typeof STATUS_PAGAMENTO_COLORS]}>
                      {STATUS_PAGAMENTO_LABELS[pagamento.status as keyof typeof STATUS_PAGAMENTO_LABELS]}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
