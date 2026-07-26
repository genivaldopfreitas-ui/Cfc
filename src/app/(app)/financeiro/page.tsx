import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card, StatCard } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { DeleteButton } from "@/components/delete-button";
import { deletePagamento, marcarComoPago } from "@/lib/actions/pagamentos";
import { formatCurrency, formatDate } from "@/lib/format";
import { STATUS_PAGAMENTO, STATUS_PAGAMENTO_LABELS, STATUS_PAGAMENTO_COLORS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function FinanceiroPage({
  searchParams,
}: {
  searchParams: { status?: string };
}) {
  const status = searchParams.status ?? "";

  const [pagamentos, pendente, atrasado, pago] = await Promise.all([
    prisma.pagamento.findMany({
      where: status ? { status } : {},
      orderBy: { dataVencimento: "desc" },
      include: { aluno: true },
      take: 100,
    }),
    prisma.pagamento.aggregate({ where: { status: "PENDENTE" }, _sum: { valor: true }, _count: true }),
    prisma.pagamento.aggregate({ where: { status: "ATRASADO" }, _sum: { valor: true }, _count: true }),
    prisma.pagamento.aggregate({ where: { status: "PAGO" }, _sum: { valor: true }, _count: true }),
  ]);

  return (
    <div>
      <PageHeader
        title="Financeiro"
        description="Controle de mensalidades e pagamentos"
        action={<LinkButton href="/financeiro/novo">+ Novo pagamento</LinkButton>}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard label={`Pendente (${pendente._count})`} value={formatCurrency(pendente._sum.valor ?? 0)} icon="⏳" accent="bg-amber-100 dark:bg-amber-900/40" />
        <StatCard label={`Atrasado (${atrasado._count})`} value={formatCurrency(atrasado._sum.valor ?? 0)} icon="⚠️" accent="bg-red-100 dark:bg-red-900/40" />
        <StatCard label={`Recebido (${pago._count})`} value={formatCurrency(pago._sum.valor ?? 0)} icon="✅" accent="bg-emerald-100 dark:bg-emerald-900/40" />
      </div>

      <Card className="p-4 mb-4">
        <form className="flex flex-col sm:flex-row gap-3">
          <select
            name="status"
            defaultValue={status}
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os status</option>
            {STATUS_PAGAMENTO.map((s) => (
              <option key={s} value={s}>
                {STATUS_PAGAMENTO_LABELS[s]}
              </option>
            ))}
          </select>
          <button type="submit" className="rounded-lg bg-gray-900 dark:bg-gray-100 dark:text-gray-900 text-white px-4 py-2 text-sm font-medium">
            Filtrar
          </button>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-left text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">Aluno</th>
                <th className="px-4 py-3 font-medium">Descrição</th>
                <th className="px-4 py-3 font-medium">Vencimento</th>
                <th className="px-4 py-3 font-medium">Valor</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {pagamentos.map((pagamento) => (
                <tr key={pagamento.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <Link href={`/alunos/${pagamento.alunoId}`} className="text-blue-600 hover:underline">
                      {pagamento.aluno.nome}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{pagamento.descricao}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatDate(pagamento.dataVencimento)}</td>
                  <td className="px-4 py-3 font-medium">{formatCurrency(pagamento.valor)}</td>
                  <td className="px-4 py-3">
                    <Badge className={STATUS_PAGAMENTO_COLORS[pagamento.status as keyof typeof STATUS_PAGAMENTO_COLORS]}>
                      {STATUS_PAGAMENTO_LABELS[pagamento.status as keyof typeof STATUS_PAGAMENTO_LABELS]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      {pagamento.status !== "PAGO" && (
                        <form action={marcarComoPago.bind(null, pagamento.id)}>
                          <button type="submit" className="text-sm font-medium text-emerald-600 hover:text-emerald-800">
                            Marcar pago
                          </button>
                        </form>
                      )}
                      <Link href={`/financeiro/${pagamento.id}/editar`} className="text-sm font-medium text-blue-600 hover:underline">
                        Editar
                      </Link>
                      <DeleteButton action={deletePagamento.bind(null, pagamento.id)} label="Excluir" />
                    </div>
                  </td>
                </tr>
              ))}
              {pagamentos.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    Nenhum pagamento encontrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
