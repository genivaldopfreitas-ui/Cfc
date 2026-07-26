import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { ALUNO_STATUS, ALUNO_STATUS_LABELS, ALUNO_STATUS_COLORS } from "@/lib/constants";
import { formatCpf, formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AlunosPage({
  searchParams,
}: {
  searchParams: { q?: string; status?: string };
}) {
  const q = searchParams.q?.trim() ?? "";
  const status = searchParams.status ?? "";

  const alunos = await prisma.aluno.findMany({
    where: {
      AND: [
        status ? { status } : {},
        q
          ? {
              OR: [
                { nome: { contains: q } },
                { cpf: { contains: q.replace(/\D/g, "") } },
              ],
            }
          : {},
      ],
    },
    orderBy: { nome: "asc" },
  });

  return (
    <div>
      <PageHeader
        title="Alunos"
        description="Gerencie os alunos matriculados na autoescola"
        action={<LinkButton href="/alunos/novo">+ Novo aluno</LinkButton>}
      />

      <Card className="p-4 mb-4">
        <form className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Buscar por nome ou CPF..."
            className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            name="status"
            defaultValue={status}
            className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os status</option>
            {ALUNO_STATUS.map((s) => (
              <option key={s} value={s}>
                {ALUNO_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="rounded-lg bg-gray-900 dark:bg-gray-100 dark:text-gray-900 text-white px-4 py-2 text-sm font-medium"
          >
            Filtrar
          </button>
        </form>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-left text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">Nome</th>
                <th className="px-4 py-3 font-medium">CPF</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Matrícula</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {alunos.map((aluno) => (
                <tr key={aluno.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <Link href={`/alunos/${aluno.id}`} className="font-medium text-blue-600 hover:underline">
                      {aluno.nome}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatCpf(aluno.cpf)}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{aluno.categoria}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatDate(aluno.dataMatricula)}</td>
                  <td className="px-4 py-3">
                    <Badge className={ALUNO_STATUS_COLORS[aluno.status as keyof typeof ALUNO_STATUS_COLORS]}>
                      {ALUNO_STATUS_LABELS[aluno.status as keyof typeof ALUNO_STATUS_LABELS]}
                    </Badge>
                  </td>
                </tr>
              ))}
              {alunos.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    Nenhum aluno encontrado.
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
