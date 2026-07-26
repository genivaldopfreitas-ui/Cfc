import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { PagamentoForm } from "../../pagamento-form";
import { updatePagamento } from "@/lib/actions/pagamentos";

export default async function EditarPagamentoPage({ params }: { params: { id: string } }) {
  const [pagamento, alunos] = await Promise.all([
    prisma.pagamento.findUnique({ where: { id: params.id } }),
    prisma.aluno.findMany({ orderBy: { nome: "asc" } }),
  ]);

  if (!pagamento) notFound();

  const action = updatePagamento.bind(null, pagamento.id);

  return (
    <div>
      <PageHeader title="Editar pagamento" />
      <Card className="p-6 max-w-3xl">
        <PagamentoForm action={action} pagamento={pagamento} alunos={alunos.map((a) => ({ id: a.id, label: a.nome }))} cancelHref="/financeiro" />
      </Card>
    </div>
  );
}
