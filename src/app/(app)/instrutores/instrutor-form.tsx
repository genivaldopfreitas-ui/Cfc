"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { FormState } from "@/lib/actions/alunos";
import { CATEGORIAS_CNH, INSTRUTOR_STATUS, INSTRUTOR_STATUS_LABELS } from "@/lib/constants";
import { Button, LinkButton } from "@/components/ui/button";

type Instrutor = {
  id: string;
  nome: string;
  cpf: string;
  telefone: string;
  email: string | null;
  cnh: string;
  categorias: string;
  status: string;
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

export function InstrutorForm({
  action,
  instrutor,
  cancelHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  instrutor?: Instrutor;
  cancelHref: string;
}) {
  const [state, formAction] = useFormState(action, null);
  const errors = state?.fieldErrors ?? {};
  const categoriasAtuais = instrutor?.categorias.split(",") ?? [];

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
            <input id="nome" name="nome" defaultValue={instrutor?.nome} className={inputClass} required />
          </Field>
        </div>

        <Field label="CPF" name="cpf" error={errors.cpf}>
          <input id="cpf" name="cpf" defaultValue={instrutor?.cpf} placeholder="000.000.000-00" className={inputClass} required />
        </Field>

        <Field label="Número da CNH" name="cnh" error={errors.cnh}>
          <input id="cnh" name="cnh" defaultValue={instrutor?.cnh} className={inputClass} required />
        </Field>

        <Field label="Telefone" name="telefone" error={errors.telefone}>
          <input id="telefone" name="telefone" defaultValue={instrutor?.telefone} placeholder="(11) 99999-0000" className={inputClass} required />
        </Field>

        <Field label="E-mail" name="email" error={errors.email}>
          <input id="email" name="email" type="email" defaultValue={instrutor?.email ?? ""} className={inputClass} />
        </Field>

        <Field label="Status" name="status" error={errors.status}>
          <select id="status" name="status" defaultValue={instrutor?.status ?? "ATIVO"} className={inputClass}>
            {INSTRUTOR_STATUS.map((s) => (
              <option key={s} value={s}>
                {INSTRUTOR_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </Field>

        <div>
          <p className="block text-sm font-medium mb-1">Categorias habilitadas</p>
          <div className="flex flex-wrap gap-3 rounded-lg border border-gray-300 dark:border-gray-700 px-3 py-2">
            {CATEGORIAS_CNH.map((c) => (
              <label key={c} className="flex items-center gap-1.5 text-sm">
                <input type="checkbox" name="categorias" value={c} defaultChecked={categoriasAtuais.includes(c)} />
                {c}
              </label>
            ))}
          </div>
          {errors.categorias && <p className="mt-1 text-xs text-red-600">{errors.categorias}</p>}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <SubmitButton label={instrutor ? "Salvar alterações" : "Cadastrar instrutor"} />
        <LinkButton href={cancelHref} variant="secondary">
          Cancelar
        </LinkButton>
      </div>
    </form>
  );
}
