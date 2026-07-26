"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { FormState } from "@/lib/actions/alunos";
import { TIPO_EXAME, TIPO_EXAME_LABELS, RESULTADO_EXAME, RESULTADO_EXAME_LABELS } from "@/lib/constants";
import { Button, LinkButton } from "@/components/ui/button";

type Option = { id: string; label: string };

type Exame = {
  id: string;
  alunoId: string;
  tipo: string;
  data: Date;
  tentativa: number;
  resultado: string;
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

export function ExameForm({
  action,
  exame,
  alunos,
  defaultAlunoId,
  cancelHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  exame?: Exame;
  alunos: Option[];
  defaultAlunoId?: string;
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
          <Field label="Aluno" name="alunoId" error={errors.alunoId}>
            <select id="alunoId" name="alunoId" defaultValue={exame?.alunoId ?? defaultAlunoId ?? ""} className={inputClass} required>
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

        <Field label="Tipo de exame" name="tipo" error={errors.tipo}>
          <select id="tipo" name="tipo" defaultValue={exame?.tipo ?? "TEORICO"} className={inputClass}>
            {TIPO_EXAME.map((t) => (
              <option key={t} value={t}>
                {TIPO_EXAME_LABELS[t]}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Data" name="data" error={errors.data}>
          <input id="data" name="data" type="date" defaultValue={toDateInput(exame?.data)} className={inputClass} required />
        </Field>

        <Field label="Tentativa" name="tentativa" error={errors.tentativa}>
          <input id="tentativa" name="tentativa" type="number" min={1} defaultValue={exame?.tentativa ?? 1} className={inputClass} required />
        </Field>

        <Field label="Resultado" name="resultado" error={errors.resultado}>
          <select id="resultado" name="resultado" defaultValue={exame?.resultado ?? "AGENDADO"} className={inputClass}>
            {RESULTADO_EXAME.map((r) => (
              <option key={r} value={r}>
                {RESULTADO_EXAME_LABELS[r]}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field label="Observações" name="observacoes" error={errors.observacoes}>
            <textarea id="observacoes" name="observacoes" defaultValue={exame?.observacoes ?? ""} rows={3} className={inputClass} />
          </Field>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <SubmitButton label={exame ? "Salvar alterações" : "Registrar exame"} />
        <LinkButton href={cancelHref} variant="secondary">
          Cancelar
        </LinkButton>
      </div>
    </form>
  );
}
