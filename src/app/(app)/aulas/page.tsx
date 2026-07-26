import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { DeleteButton } from "@/components/delete-button";
import { deleteAula } from "@/lib/actions/aulas";
import { formatDate } from "@/lib/format";
import {
  STATUS_AULA,
  STATUS_AULA_LABELS,
  STATUS_AULA_COLORS,
  TIPO_AULA_LABELS,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AulasPage({
  searchParams,
}: {
  searchParams: { status?: string; data?: string };
}) {
  const status = searchParams.status ?? "";
  const data = searchParams.data ?? "";

  const aulas = await prisma.aula.findMany({
    where: {
      AND: [
        status ? { status } : {},
        data
          ? {
              data: {
                gte: new Date(`${data}T00:00:00`),
                lte: new Date(`${data}T23:59:59`),
              },
            }
          : {},
      ],
    },
    orderBy: { data: "desc" },
    include: { aluno: true, instrutor: true, veiculo: true },
    take: 100,
  });

  return (
    <div>
      <PageHeader
        title="Agenda de aulas"
        description="Aulas teóricas e práticas agendadas"
        action={<LinkButton href="/aulas/novo">+ Agendar aula</LinkButton>}
      />

      <Card className="p-4 mb-4">
        <form className="flex flex-col sm:flex-row gap-3">
          <input
            type="date"
            name="data"
            defaultValue={data}
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="status"
            defaultValue={status}
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os status</option>
            {STATUS_AULA.map((s) => (
              <option key={s} value={s}>
                {STATUS_AULA_LABELS[s]}
              </option>
            ))}
          </select>
          <button type="submit" className="rounded-lg bg-gray-900 dark:bg-gray-100 dark:text-gray-900 text-white px-4 py-2 text-sm font-medium">
            Filtrar
          </button>
          {(status || data) && (
            <Link href="/aulas" className="text-sm text-blue-600 hover:underline self-center">
              Limpar filtros
            </Link>
          )}
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-left text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">Data / Hora</th>
                <th className="px-4 py-3 font-medium">Aluno</th>
                <th className="px-4 py-3 font-medium">Instrutor</th>
                <th className="px-4 py-3 font-medium">Tipo</th>
                <th className="px-4 py-3 font-medium">Veículo</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {aulas.map((aula) => (
                <tr key={aula.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3 whitespace-nowrap">
                    {formatDate(aula.data)} · {aula.horaInicio}-{aula.horaFim}
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/alunos/${aula.alunoId}`} className="text-blue-600 hover:underline">
                      {aula.aluno.nome}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{aula.instrutor.nome}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                    {TIPO_AULA_LABELS[aula.tipo as keyof typeof TIPO_AULA_LABELS]}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{aula.veiculo?.placa ?? "—"}</td>
                  <td className="px-4 py-3">
                    <Badge className={STATUS_AULA_COLORS[aula.status as keyof typeof STATUS_AULA_COLORS]}>
                      {STATUS_AULA_LABELS[aula.status as keyof typeof STATUS_AULA_LABELS]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <Link href={`/aulas/${aula.id}/editar`} className="text-sm font-medium text-blue-600 hover:underline">
                        Editar
                      </Link>
                      <DeleteButton action={deleteAula.bind(null, aula.id)} label="Excluir" />
                    </div>
                  </td>
                </tr>
              ))}
              {aulas.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                    Nenhuma aula encontrada.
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
