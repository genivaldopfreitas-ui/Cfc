import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { ExameForm } from "../../exame-form";
import { updateExame } from "@/lib/actions/exames";

export default async function EditarExamePage({ params }: { params: { id: string } }) {
  const [exame, alunos] = await Promise.all([
    prisma.exame.findUnique({ where: { id: params.id } }),
    prisma.aluno.findMany({ orderBy: { nome: "asc" } }),
  ]);

  if (!exame) notFound();

  const action = updateExame.bind(null, exame.id);

  return (
    <div>
      <PageHeader title="Editar exame" />
      <Card className="p-6 max-w-3xl">
        <ExameForm action={action} exame={exame} alunos={alunos.map((a) => ({ id: a.id, label: a.nome }))} cancelHref="/exames" />
      </Card>
    </div>
  );
}
