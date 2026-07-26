import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkButton } from "@/components/ui/button";
import { DeleteButton } from "@/components/delete-button";
import { deleteAluno } from "@/lib/actions/alunos";
import { formatCpf, formatCurrency, formatDate } from "@/lib/format";
import {
  ALUNO_STATUS_LABELS,
  ALUNO_STATUS_COLORS,
  STATUS_AULA_LABELS,
  STATUS_AULA_COLORS,
  STATUS_PAGAMENTO_LABELS,
  STATUS_PAGAMENTO_COLORS,
  RESULTADO_EXAME_LABELS,
  RESULTADO_EXAME_COLORS,
  TIPO_AULA_LABELS,
  TIPO_EXAME_LABELS,
} from "@/lib/constants";

export const dynamic = "force-dynamic";

export default async function AlunoDetailPage({ params }: { params: { id: string } }) {
  const aluno = await prisma.aluno.findUnique({
    where: { id: params.id },
    include: {
      aulas: { orderBy: { data: "desc" }, include: { instrutor: true, veiculo: true }, take: 10 },
      pagamentos: { orderBy: { dataVencimento: "desc" }, take: 10 },
      exames: { orderBy: { data: "desc" }, take: 10 },
    },
  });

  if (!aluno) notFound();

  const action = deleteAluno.bind(null, aluno.id);

  return (
    <div>
      <PageHeader
        title={aluno.nome}
        description={`CPF ${formatCpf(aluno.cpf)} · Matriculado em ${formatDate(aluno.dataMatricula)}`}
        action={
          <div className="flex gap-2 items-center">
            <LinkButton href={`/alunos/${aluno.id}/editar`} variant="secondary">
              Editar
            </LinkButton>
            <DeleteButton action={action} confirmMessage="Excluir este aluno também removerá suas aulas, pagamentos e exames. Continuar?" />
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5 lg:col-span-1 h-fit">
          <h2 className="font-semibold mb-4">Dados cadastrais</h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-gray-500">Status</dt>
              <dd className="mt-1">
                <Badge className={ALUNO_STATUS_COLORS[aluno.status as keyof typeof ALUNO_STATUS_COLORS]}>
                  {ALUNO_STATUS_LABELS[aluno.status as keyof typeof ALUNO_STATUS_LABELS]}
                </Badge>
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Categoria pretendida</dt>
              <dd className="font-medium">{aluno.categoria}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Data de nascimento</dt>
              <dd className="font-medium">{formatDate(aluno.dataNascimento)}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Telefone</dt>
              <dd className="font-medium">{aluno.telefone}</dd>
            </div>
            {aluno.email && (
              <div>
                <dt className="text-gray-500">E-mail</dt>
                <dd className="font-medium break-all">{aluno.email}</dd>
              </div>
            )}
            {aluno.endereco && (
              <div>
                <dt className="text-gray-500">Endereço</dt>
                <dd className="font-medium">{aluno.endereco}</dd>
              </div>
            )}
            {aluno.observacoes && (
              <div>
                <dt className="text-gray-500">Observações</dt>
                <dd className="font-medium">{aluno.observacoes}</dd>
              </div>
            )}
          </dl>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Aulas recentes</h2>
              <Link href={`/aulas/novo?alunoId=${aluno.id}`} className="text-sm text-blue-600 hover:underline">
                + Agendar aula
              </Link>
            </div>
            {aluno.aulas.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhuma aula registrada.</p>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {aluno.aulas.map((aula) => (
                  <li key={aula.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium">
                        {TIPO_AULA_LABELS[aula.tipo as keyof typeof TIPO_AULA_LABELS]} · {formatDate(aula.data)}{" "}
                        {aula.horaInicio}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {aula.instrutor.nome}
                        {aula.veiculo ? ` · ${aula.veiculo.placa}` : ""}
                      </p>
                    </div>
                    <Badge className={STATUS_AULA_COLORS[aula.status as keyof typeof STATUS_AULA_COLORS]}>
                      {STATUS_AULA_LABELS[aula.status as keyof typeof STATUS_AULA_LABELS]}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Pagamentos</h2>
              <Link href={`/financeiro/novo?alunoId=${aluno.id}`} className="text-sm text-blue-600 hover:underline">
                + Novo pagamento
              </Link>
            </div>
            {aluno.pagamentos.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhum pagamento registrado.</p>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {aluno.pagamentos.map((pagamento) => (
                  <li key={pagamento.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium truncate">{pagamento.descricao}</p>
                      <p className="text-xs text-gray-500">Vencimento {formatDate(pagamento.dataVencimento)}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-semibold">{formatCurrency(pagamento.valor)}</p>
                      <Badge className={STATUS_PAGAMENTO_COLORS[pagamento.status as keyof typeof STATUS_PAGAMENTO_COLORS]}>
                        {STATUS_PAGAMENTO_LABELS[pagamento.status as keyof typeof STATUS_PAGAMENTO_LABELS]}
                      </Badge>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Exames</h2>
              <Link href={`/exames/novo?alunoId=${aluno.id}`} className="text-sm text-blue-600 hover:underline">
                + Novo exame
              </Link>
            </div>
            {aluno.exames.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhum exame registrado.</p>
            ) : (
              <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                {aluno.exames.map((exame) => (
                  <li key={exame.id} className="py-2.5 flex items-center justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium">
                        {TIPO_EXAME_LABELS[exame.tipo as keyof typeof TIPO_EXAME_LABELS]} · Tentativa {exame.tentativa}
                      </p>
                      <p className="text-xs text-gray-500">{formatDate(exame.data)}</p>
                    </div>
                    <Badge className={RESULTADO_EXAME_COLORS[exame.resultado as keyof typeof RESULTADO_EXAME_COLORS]}>
                      {RESULTADO_EXAME_LABELS[exame.resultado as keyof typeof RESULTADO_EXAME_LABELS]}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
