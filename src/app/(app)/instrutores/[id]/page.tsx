import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { DeleteButton } from "@/components/delete-button";
import { deleteInstrutor } from "@/lib/actions/instrutores";
import { formatCpf, formatDate } from "@/lib/format";
import {
  INSTRUTOR_STATUS_LABELS,
  STATUS_AULA_LABELS,
  STATUS_AULA_COLORS,
  TIPO_AULA_LABELS,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function InstrutorDetailPage({ params }: { params: { id: string } }) {
  const instrutor = await prisma.instrutor.findUnique({
    where: { id: params.id },
    include: {
      aulas: { orderBy: { data: "desc" }, include: { aluno: true, veiculo: true }, take: 10 },
    },
  });

  if (!instrutor) notFound();

  const action = deleteInstrutor.bind(null, instrutor.id);

  return (
    <div>
      <PageHeader
        title={instrutor.nome}
        description={`CPF ${formatCpf(instrutor.cpf)} · CNH ${instrutor.cnh}`}
        action={
          <div className="flex gap-2 items-center">
            <LinkButton href={`/instrutores/${instrutor.id}/editar`} variant="secondary">
              Editar
            </LinkButton>
            <DeleteButton action={action} confirmMessage="Excluir este instrutor também removerá as aulas vinculadas a ele. Continuar?" />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5 lg:col-span-1 h-fit">
          <h2 className="font-semibold mb-4">Dados cadastrais</h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Status</dt>
              <dd className="mt-1">
                <Badge
                  className={
                    instrutor.status === "ATIVO"
                      ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                      : "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300"
                  }
                >
                  {INSTRUTOR_STATUS_LABELS[instrutor.status as keyof typeof INSTRUTOR_STATUS_LABELS]}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Categorias habilitadas</dt>
              <dd className="font-medium">{instrutor.categorias.split(",").join(", ")}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Telefone</dt>
              <dd className="font-medium">{instrutor.telefone}</dd>
            </div>
            {instrutor.email && (
              <div>
                <dt className="text-gray-500">E-mail</dt>
                <dd className="font-medium break-all">{instrutor.email}</dd>
              </div>
            )}
          </dl>
        </Card>

        <div className="lg:col-span-2">
          <Card className="p-5">
            <h2 className="font-semibold mb-3">Aulas recentes</h2>
            {instrutor.aulas.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhuma aula registrada.</p>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {instrutor.aulas.map((aula) => (
                  <li key={aula.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium">
                        {TIPO_AULA_LABELS[aula.tipo as keyof typeof TIPO_AULA_LABELS]} · {formatDate(aula.data)}{" "}
                        {aula.horaInicio}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {aula.aluno.nome}
                        {aula.veiculo ? ` · ${aula.veiculo.placa}` : ""}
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
        </div>
      </div>
    </div>
  );
}
