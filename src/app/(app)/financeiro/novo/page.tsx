import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { PagamentoForm } from "../pagamento-form";
import { createPagamento } from "@/lib/actions/pagamentos";

export default async function NovoPagamentoPage({ searchParams }: { searchParams: { alunoId?: string } }) {
  const alunos = await prisma.aluno.findMany({ orderBy: { nome: "asc" } });

  return (
    <div>
      <PageHeader title="Novo pagamento" description="Registre uma mensalidade ou cobrança" />
      <Card className="p-6 max-w-3xl">
        <PagamentoForm
          action={createPagamento}
          alunos={alunos.map((a) => ({ id: a.id, label: a.nome }))}
          defaultAlunoId={searchParams.alunoId}
          cancelHref="/financeiro"
        />
      </Card>
    </div>
  );
}
