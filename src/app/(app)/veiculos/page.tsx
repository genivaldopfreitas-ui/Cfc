import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { VEICULO_STATUS_LABELS, VEICULO_STATUS_COLORS } from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function VeiculosPage() {
  const veiculos = await prisma.veiculo.findMany({ orderBy: { placa: "asc" } });

  return (
    <div>
      <PageHeader
        title="Veículos"
        description="Gerencie a frota da autoescola"
        action={<LinkButton href="/veiculos/novo">+ Novo veículo</LinkButton>}
      />

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/60 text-left text-gray-500 dark:text-gray-400">
              <tr>
                <th className="px-4 py-3 font-medium">Placa</th>
                <th className="px-4 py-3 font-medium">Veículo</th>
                <th className="px-4 py-3 font-medium">Categoria</th>
                <th className="px-4 py-3 font-medium">Km</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {veiculos.map((veiculo) => (
                <tr key={veiculo.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <Link href={`/veiculos/${veiculo.id}`} className="font-medium text-blue-600 hover:underline">
                      {veiculo.placa}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">
                    {veiculo.marca} {veiculo.modelo} ({veiculo.ano})
                  </td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{veiculo.categoria}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300">{veiculo.quilometragem.toLocaleString("pt-BR")} km</td>
                  <td className="px-4 py-3">
                    <Badge className={VEICULO_STATUS_COLORS[veiculo.status as keyof typeof VEICULO_STATUS_COLORS]}>
                      {VEICULO_STATUS_LABELS[veiculo.status as keyof typeof VEICULO_STATUS_LABELS]}
                    </Badge>
                  </td>
                </tr>
              ))}
              {veiculos.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                    Nenhum veículo cadastrado.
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
