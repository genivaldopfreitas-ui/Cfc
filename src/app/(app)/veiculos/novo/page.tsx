import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { VeiculoForm } from "../veiculo-form";
import { createVeiculo } from "@/lib/actions/veiculos";

export default function NovoVeiculoPage() {
  return (
    <div>
      <PageHeader title="Novo veículo" description="Cadastre um novo veículo na frota" />
      <Card className="p-6 max-w-2xl">
        <VeiculoForm action={createVeiculo} cancelHref="/veiculos" />
      </Card>
    </div>
  );
}
