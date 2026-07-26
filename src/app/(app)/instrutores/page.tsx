import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { INSTRUTOR_STATUS_LABELS } from "@/lib/constants";
import { formatCpf } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function InstrutoresPage() {
  const instrutores = await prisma.instrutor.findMany({ orderBy: { nome: "asc" } });

  return (
    <div>
      <PageHeader
        title="Instrutores"
        description="Gerencie o quadro de instrutores"
        action={<LinkButton href="/instrutores/novo">+ Novo instrutor</LinkButton>}
      />

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-left text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">Nome</th>
                <th className="px-4 py-3 font-medium">CPF</th>
                <th className="px-4 py-3 font-medium">Categorias</th>
                <th className="px-4 py-3 font-medium">Telefone</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {instrutores.map((instrutor) => (
                <tr key={instrutor.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <Link href={`/instrutores/${instrutor.id}`} className="font-medium text-blue-600 hover:underline">
                      {instrutor.nome}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{formatCpf(instrutor.cpf)}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{instrutor.categorias.split(",").join(", ")}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{instrutor.telefone}</td>
                  <td className="px-4 py-3">
                    <Badge
                      className={
                        instrutor.status === "ATIVO"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                          : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300"
                      }
                    >
                      {INSTRUTOR_STATUS_LABELS[instrutor.status as keyof typeof INSTRUTOR_STATUS_LABELS]}
                    </Badge>
                  </td>
                </tr>
              ))}
              {instrutores.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    Nenhum instrutor cadastrado.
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
