import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { DeleteButton } from "@/components/delete-button";
import { deleteVeiculo } from "@/lib/actions/veiculos";
import { formatDate } from "@/lib/format";
import {
  VEICULO_STATUS_LABELS,
  VEICULO_STATUS_COLORS,
  STATUS_AULA_LABELS,
  STATUS_AULA_COLORS,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function VeiculoDetailPage({ params }: { params: { id: string } }) {
  const veiculo = await prisma.veiculo.findUnique({
    where: { id: params.id },
    include: {
      aulas: { orderBy: { data: "desc" }, include: { aluno: true, instrutor: true }, take: 10 },
    },
  });

  if (!veiculo) notFound();

  const action = deleteVeiculo.bind(null, veiculo.id);

  return (
    <div>
      <PageHeader
        title={veiculo.placa}
        description={`${veiculo.marca} ${veiculo.modelo} · ${veiculo.ano}`}
        action={
          <div className="flex gap-2 items-center">
            <LinkButton href={`/veiculos/${veiculo.id}/editar`} variant="secondary">
              Editar
            </LinkButton>
            <DeleteButton action={action} confirmMessage="Excluir este veículo? As aulas vinculadas manterão o registro sem veículo." />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5 lg:col-span-1 h-fit">
          <h2 className="font-semibold mb-4">Dados do veículo</h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Status</dt>
              <dd className="mt-1">
                <Badge className={VEICULO_STATUS_COLORS[veiculo.status as keyof typeof VEICULO_STATUS_COLORS]}>
                  {VEICULO_STATUS_LABELS[veiculo.status as keyof typeof VEICULO_STATUS_LABELS]}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Categoria</dt>
              <dd className="font-medium">{veiculo.categoria}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Quilometragem</dt>
              <dd className="font-medium">{veiculo.quilometragem.toLocaleString("pt-BR")} km</dd>
            </div>
          </dl>
        </Card>

        <div className="lg:col-span-2">
          <Card className="p-5">
            <h2 className="font-semibold mb-3">Aulas recentes</h2>
            {veiculo.aulas.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhuma aula registrada com este veículo.</p>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {veiculo.aulas.map((aula) => (
                  <li key={aula.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium">
                        {formatDate(aula.data)} {aula.horaInicio}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {aula.aluno.nome} · {aula.instrutor.nome}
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
