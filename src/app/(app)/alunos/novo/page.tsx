import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { AlunoForm } from "../aluno-form";
import { createAluno } from "@/lib/actions/alunos";

export default function NovoAlunoPage() {
  return (
    <div>
      <PageHeader title="Novo aluno" description="Cadastre um novo aluno na autoescola" />
      <Card className="p-6 max-w-3xl">
        <AlunoForm action={createAluno} cancelHref="/alunos" />
      </Card>
    </div>
  );
}
