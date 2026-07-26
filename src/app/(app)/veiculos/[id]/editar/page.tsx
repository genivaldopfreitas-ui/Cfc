import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { VeiculoForm } from "../../veiculo-form";
import { updateVeiculo } from "@/lib/actions/veiculos";

export default async function EditarVeiculoPage({ params }: { params: { id: string } }) {
  const veiculo = await prisma.veiculo.findUnique({ where: { id: params.id } });
  if (!veiculo) notFound();

  const action = updateVeiculo.bind(null, veiculo.id);

  return (
    <div>
      <PageHeader title="Editar veículo" description={veiculo.placa} />
      <Card className="p-6 max-w-2xl">
        <VeiculoForm action={action} veiculo={veiculo} cancelHref={`/veiculos/${veiculo.id}`} />
      </Card>
    </div>
  );
}
