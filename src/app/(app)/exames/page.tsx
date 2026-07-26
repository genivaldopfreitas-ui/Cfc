import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { DeleteButton } from "@/components/delete-button";
import { deleteExame } from "@/lib/actions/exames";
import { formatDate } from "@/lib/format";
import {
  TIPO_EXAME_LABELS,
  RESULTADO_EXAME,
  RESULTADO_EXAME_LABELS,
  RESULTADO_EXAME_COLORS,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function ExamesPage({
  searchParams,
}: {
  searchParams: { resultado?: string };
}) {
  const resultado = searchParams.resultado ?? "";

  const exames = await prisma.exame.findMany({
    where: resultado ? { resultado } : {},
    orderBy: { data: "desc" },
    include: { aluno: true },
    take: 100,
  });

  return (
    <div>
      <PageHeader
        title="Exames"
        description="Exames teóricos e práticos dos alunos"
        action={<LinkButton href="/exames/novo">+ Novo exame</LinkButton>}
      />

      <Card className="p-4 mb-4">
        <form className="flex flex-col sm:flex-row gap-3">
          <select
            name="resultado"
            defaultValue={resultado}
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os resultados</option>
            {RESULTADO_EXAME.map((r) => (
              <option key={r} value={r}>
                {RESULTADO_EXAME_LABELS[r]}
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
                <th className="px-4 py-3 font-medium">Tipo</th>
                <th className="px-4 py-3 font-medium">Data</th>
                <th className="px-4 py-3 font-medium">Tentativa</th>
                <th className="px-4 py-3 font-medium">Resultado</th>
                <th className="px-4 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {exames.map((exame) => (
                <tr key={exame.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <Link href={`/alunos/${exame.alunoId}`} className="text-blue-600 hover:underline">
                      {exame.aluno.nome}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                    {TIPO_EXAME_LABELS[exame.tipo as keyof typeof TIPO_EXAME_LABELS]}
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatDate(exame.data)}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{exame.tentativa}ª</td>
                  <td className="px-4 py-3">
                    <Badge className={RESULTADO_EXAME_COLORS[exame.resultado as keyof typeof RESULTADO_EXAME_COLORS]}>
                      {RESULTADO_EXAME_LABELS[exame.resultado as keyof typeof RESULTADO_EXAME_LABELS]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-3">
                      <Link href={`/exames/${exame.id}/editar`} className="text-sm font-medium text-blue-600 hover:underline">
                        Editar
                      </Link>
                      <DeleteButton action={deleteExame.bind(null, exame.id)} label="Excluir" />
                    </div>
                  </td>
                </tr>
              ))}
              {exames.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                    Nenhum exame encontrado.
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
