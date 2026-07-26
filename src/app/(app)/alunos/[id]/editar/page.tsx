import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { AlunoForm } from "../../aluno-form";
import { updateAluno } from "@/lib/actions/alunos";

export default async function EditarAlunoPage({ params }: { params: { id: string } }) {
  const aluno = await prisma.aluno.findUnique({ where: { id: params.id } });
  if (!aluno) notFound();

  const action = updateAluno.bind(null, aluno.id);

  return (
    <div>
      <PageHeader title={`Editar aluno`} description={aluno.nome} />
      <Card className="p-6 max-w-3xl">
        <AlunoForm action={action} aluno={aluno} cancelHref={`/alunos/${aluno.id}`} />
      </Card>
    </div>
  );
}
