import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { ExameForm } from "../exame-form";
import { createExame } from "@/lib/actions/exames";

export default async function NovoExamePage({ searchParams }: { searchParams: { alunoId?: string } }) {
  const alunos = await prisma.aluno.findMany({ orderBy: { nome: "asc" } });

  return (
    <div>
      <PageHeader title="Novo exame" description="Registre um exame teórico ou prático" />
      <Card className="p-6 max-w-3xl">
        <ExameForm
          action={createExame}
          alunos={alunos.map((a) => ({ id: a.id, label: a.nome }))}
          defaultAlunoId={searchParams.alunoId}
          cancelHref="/exames"
        />
      </Card>
    </div>
  );
}
