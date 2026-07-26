import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { AulaForm } from "../aula-form";
import { createAula } from "@/lib/actions/aulas";

export default async function NovaAulaPage({ searchParams }: { searchParams: { alunoId?: string } }) {
  const [alunos, instrutores, veiculos] = await Promise.all([
    prisma.aluno.findMany({ where: { status: "ATIVO" }, orderBy: { nome: "asc" } }),
    prisma.instrutor.findMany({ where: { status: "ATIVO" }, orderBy: { nome: "asc" } }),
    prisma.veiculo.findMany({ where: { status: "ATIVO" }, orderBy: { placa: "asc" } }),
  ]);

  return (
    <div>
      <PageHeader title="Agendar aula" description="Cadastre uma nova aula teórica ou prática" />
      <Card className="p-6 max-w-3xl">
        <AulaForm
          action={createAula}
          alunos={alunos.map((a) => ({ id: a.id, label: a.nome }))}
          instrutores={instrutores.map((i) => ({ id: i.id, label: i.nome }))}
          veiculos={veiculos.map((v) => ({ id: v.id, label: `${v.placa} — ${v.modelo}` }))}
          defaultAlunoId={searchParams.alunoId}
          cancelHref="/aulas"
        />
      </Card>
    </div>
  );
}
