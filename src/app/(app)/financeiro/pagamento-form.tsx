"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { FormState } from "@/lib/actions/alunos";
import { STATUS_PAGAMENTO, STATUS_PAGAMENTO_LABELS, FORMA_PAGAMENTO, FORMA_PAGAMENTO_LABELS } from "@/lib/constants";
import { Button, LinkButton } from "@/components/ui/button";

type Option = { id: string; label: string };

type Pagamento = {
  id: string;
  alunoId: string;
  descricao: string;
  valor: number;
  dataVencimento: Date;
  dataPagamento: Date | null;
  status: string;
  formaPagamento: string | null;
  observacoes: string | null;
};

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? "Salvando..." : label}
    </Button>
  );
}

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500";

export function PagamentoForm({
  action,
  pagamento,
  alunos,
  defaultAlunoId,
  cancelHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  pagamento?: Pagamento;
  alunos: Option[];
  defaultAlunoId?: string;
  cancelHref: string;
}) {
  const [state, formAction] = useFormState(action, null);
  const errors = state?.fieldErrors ?? {};

  const toDateInput = (d?: Date | null) => (d ? new Date(d).toISOString().slice(0, 10) : "");

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <div className="rounded-lg bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm px-3 py-2">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Field label="Aluno" name="alunoId" error={errors.alunoId}>
            <select id="alunoId" name="alunoId" defaultValue={pagamento?.alunoId ?? defaultAlunoId ?? ""} className={inputClass} required>
              <option value="" disabled>
                Selecione um aluno
              </option>
              {alunos.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field label="Descrição" name="descricao" error={errors.descricao}>
            <input id="descricao" name="descricao" defaultValue={pagamento?.descricao} placeholder="Ex: Mensalidade 1/3" className={inputClass} required />
          </Field>
        </div>

        <Field label="Valor (R$)" name="valor" error={errors.valor}>
          <input id="valor" name="valor" type="number" step="0.01" min="0" defaultValue={pagamento?.valor} className={inputClass} required />
        </Field>

        <Field label="Status" name="status" error={errors.status}>
          <select id="status" name="status" defaultValue={pagamento?.status ?? "PENDENTE"} className={inputClass}>
            {STATUS_PAGAMENTO.map((s) => (
              <option key={s} value={s}>
                {STATUS_PAGAMENTO_LABELS[s]}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Data de vencimento" name="dataVencimento" error={errors.dataVencimento}>
          <input
            id="dataVencimento"
            name="dataVencimento"
            type="date"
            defaultValue={toDateInput(pagamento?.dataVencimento) || new Date().toISOString().slice(0, 10)}
            className={inputClass}
            required
          />
        </Field>

        <Field label="Data de pagamento" name="dataPagamento" error={errors.dataPagamento}>
          <input id="dataPagamento" name="dataPagamento" type="date" defaultValue={toDateInput(pagamento?.dataPagamento)} className={inputClass} />
        </Field>

        <Field label="Forma de pagamento" name="formaPagamento" error={errors.formaPagamento}>
          <select id="formaPagamento" name="formaPagamento" defaultValue={pagamento?.formaPagamento ?? ""} className={inputClass}>
            <option value="">Não informado</option>
            {FORMA_PAGAMENTO.map((f) => (
              <option key={f} value={f}>
                {FORMA_PAGAMENTO_LABELS[f]}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field label="Observações" name="observacoes" error={errors.observacoes}>
            <textarea id="observacoes" name="observacoes" defaultValue={pagamento?.observacoes ?? ""} rows={3} className={inputClass} />
          </Field>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <SubmitButton label={pagamento ? "Salvar alterações" : "Registrar pagamento"} />
        <LinkButton href={cancelHref} variant="secondary">
          Cancelar
        </LinkButton>
      </div>
    </form>
  );
}
