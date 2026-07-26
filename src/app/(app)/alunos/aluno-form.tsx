"use client";

import { useFormState, useFormStatus } from "react-dom";
import { FormState } from "@/lib/actions/alunos";
import { CATEGORIAS_CNH, ALUNO_STATUS, ALUNO_STATUS_LABELS } from "@/lib/constants";
import { Button, LinkButton } from "@/components/ui/button";

type Aluno = {
  id: string;
  nome: string;
  cpf: string;
  rg: string | null;
  dataNascimento: Date;
  telefone: string;
  email: string | null;
  endereco: string | null;
  categoria: string;
  status: string;
  dataMatricula: Date;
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

function Field({
  label,
  name,
  error,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  children: React.ReactNode;
}) {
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

export function AlunoForm({
  action,
  aluno,
  cancelHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  aluno?: Aluno;
  cancelHref: string;
}) {
  const [state, formAction] = useFormState(action, null);
  const errors = state?.fieldErrors ?? {};

  const toDateInput = (d?: Date) => (d ? new Date(d).toISOString().slice(0, 10) : "");

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <div className="rounded-lg bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm px-3 py-2">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Field label="Nome completo" name="nome" error={errors.nome}>
            <input id="nome" name="nome" defaultValue={aluno?.nome} className={inputClass} required />
          </Field>
        </div>

        <Field label="CPF" name="cpf" error={errors.cpf}>
          <input
            id="cpf"
            name="cpf"
            defaultValue={aluno?.cpf}
            placeholder="000.000.000-00"
            className={inputClass}
            required
          />
        </Field>

        <Field label="RG" name="rg" error={errors.rg}>
          <input id="rg" name="rg" defaultValue={aluno?.rg ?? ""} className={inputClass} />
        </Field>

        <Field label="Data de nascimento" name="dataNascimento" error={errors.dataNascimento}>
          <input
            id="dataNascimento"
            name="dataNascimento"
            type="date"
            defaultValue={toDateInput(aluno?.dataNascimento)}
            className={inputClass}
            required
          />
        </Field>

        <Field label="Telefone" name="telefone" error={errors.telefone}>
          <input
            id="telefone"
            name="telefone"
            defaultValue={aluno?.telefone}
            placeholder="(11) 99999-0000"
            className={inputClass}
            required
          />
        </Field>

        <Field label="E-mail" name="email" error={errors.email}>
          <input id="email" name="email" type="email" defaultValue={aluno?.email ?? ""} className={inputClass} />
        </Field>

        <Field label="Categoria pretendida" name="categoria" error={errors.categoria}>
          <select id="categoria" name="categoria" defaultValue={aluno?.categoria ?? "B"} className={inputClass}>
            {CATEGORIAS_CNH.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Status" name="status" error={errors.status}>
          <select id="status" name="status" defaultValue={aluno?.status ?? "ATIVO"} className={inputClass}>
            {ALUNO_STATUS.map((s) => (
              <option key={s} value={s}>
                {ALUNO_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Data de matrícula" name="dataMatricula" error={errors.dataMatricula}>
          <input
            id="dataMatricula"
            name="dataMatricula"
            type="date"
            defaultValue={toDateInput(aluno?.dataMatricula) || new Date().toISOString().slice(0, 10)}
            className={inputClass}
            required
          />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Endereço" name="endereco" error={errors.endereco}>
            <input id="endereco" name="endereco" defaultValue={aluno?.endereco ?? ""} className={inputClass} />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field label="Observações" name="observacoes" error={errors.observacoes}>
            <textarea
              id="observacoes"
              name="observacoes"
              defaultValue={aluno?.observacoes ?? ""}
              rows={3}
              className={inputClass}
            />
          </Field>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <SubmitButton label={aluno ? "Salvar alterações" : "Cadastrar aluno"} />
        <LinkButton href={cancelHref} variant="secondary">
          Cancelar
        </LinkButton>
      </div>
    </form>
  );
}
