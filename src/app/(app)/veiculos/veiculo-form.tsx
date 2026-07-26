"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { FormState } from "@/lib/actions/alunos";
import { CATEGORIAS_CNH, VEICULO_STATUS, VEICULO_STATUS_LABELS } from "@/lib/constants";
import { Button, LinkButton } from "@/components/ui/button";

type Veiculo = {
  id: string;
  placa: string;
  modelo: string;
  marca: string;
  ano: number;
  categoria: string;
  status: string;
  quilometragem: number;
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

export function VeiculoForm({
  action,
  veiculo,
  cancelHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  veiculo?: Veiculo;
  cancelHref: string;
}) {
  const [state, formAction] = useFormState(action, null);
  const errors = state?.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-5">
      {state?.error && (
        <div className="rounded-lg bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm px-3 py-2">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Placa" name="placa" error={errors.placa}>
          <input id="placa" name="placa" defaultValue={veiculo?.placa} placeholder="ABC1D23" className={`${inputClass} uppercase`} required />
        </Field>

        <Field label="Categoria" name="categoria" error={errors.categoria}>
          <select id="categoria" name="categoria" defaultValue={veiculo?.categoria ?? "B"} className={inputClass}>
            {CATEGORIAS_CNH.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Marca" name="marca" error={errors.marca}>
          <input id="marca" name="marca" defaultValue={veiculo?.marca} className={inputClass} required />
        </Field>

        <Field label="Modelo" name="modelo" error={errors.modelo}>
          <input id="modelo" name="modelo" defaultValue={veiculo?.modelo} className={inputClass} required />
        </Field>

        <Field label="Ano" name="ano" error={errors.ano}>
          <input id="ano" name="ano" type="number" defaultValue={veiculo?.ano ?? new Date().getFullYear()} className={inputClass} required />
        </Field>

        <Field label="Quilometragem" name="quilometragem" error={errors.quilometragem}>
          <input id="quilometragem" name="quilometragem" type="number" defaultValue={veiculo?.quilometragem ?? 0} className={inputClass} required />
        </Field>

        <Field label="Status" name="status" error={errors.status}>
          <select id="status" name="status" defaultValue={veiculo?.status ?? "ATIVO"} className={inputClass}>
            {VEICULO_STATUS.map((s) => (
              <option key={s} value={s}>
                {VEICULO_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="flex gap-3 pt-2">
        <SubmitButton label={veiculo ? "Salvar alterações" : "Cadastrar veículo"} />
        <LinkButton href={cancelHref} variant="secondary">
          Cancelar
        </LinkButton>
      </div>
    </form>
  );
}
