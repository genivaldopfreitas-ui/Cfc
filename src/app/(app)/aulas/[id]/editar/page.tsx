import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { AulaForm } from "../../aula-form";
import { updateAula } from "@/lib/actions/aulas";

export default async function EditarAulaPage({ params }: { params: { id: string } }) {
  const [aula, alunos, instrutores, veiculos] = await Promise.all([
    prisma.aula.findUnique({ where: { id: params.id } }),
    prisma.aluno.findMany({ orderBy: { nome: "asc" } }),
    prisma.instrutor.findMany({ orderBy: { nome: "asc" } }),
    prisma.veiculo.findMany({ orderBy: { placa: "asc" } }),
  ]);

  if (!aula) notFound();

  const action = updateAula.bind(null, aula.id);

  return (
    <div>
      <PageHeader title="Editar aula" />
      <Card className="p-6 max-w-3xl">
        <AulaForm
          action={action}
          aula={aula}
          alunos={alunos.map((a) => ({ id: a.id, label: a.nome }))}
          instrutores={instrutores.map((i) => ({ id: i.id, label: i.nome }))}
          veiculos={veiculos.map((v) => ({ id: v.id, label: `${v.placa} — ${v.modelo}` }))}
          cancelHref="/aulas"
        />
      </Card>
    </div>
  );
}
