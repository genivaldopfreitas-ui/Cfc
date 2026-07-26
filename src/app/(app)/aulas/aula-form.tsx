"use client";

import { useFormState, useFormStatus } from "react-dom";
import type { FormState } from "@/lib/actions/alunos";
import { TIPO_AULA, TIPO_AULA_LABELS, STATUS_AULA, STATUS_AULA_LABELS } from "@/lib/constants";
import { Button, LinkButton } from "@/components/ui/button";

type Option = { id: string; label: string };

type Aula = {
  id: string;
  alunoId: string;
  instrutorId: string;
  veiculoId: string | null;
  tipo: string;
  data: Date;
  horaInicio: string;
  horaFim: string;
  status: string;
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

export function AulaForm({
  action,
  aula,
  alunos,
  instrutores,
  veiculos,
  defaultAlunoId,
  cancelHref,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  aula?: Aula;
  alunos: Option[];
  instrutores: Option[];
  veiculos: Option[];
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
        <Field label="Aluno" name="alunoId" error={errors.alunoId}>
          <select id="alunoId" name="alunoId" defaultValue={aula?.alunoId ?? defaultAlunoId ?? ""} className={inputClass} required>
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

        <Field label="Instrutor" name="instrutorId" error={errors.instrutorId}>
          <select id="instrutorId" name="instrutorId" defaultValue={aula?.instrutorId ?? ""} className={inputClass} required>
            <option value="" disabled>
              Selecione um instrutor
            </option>
            {instrutores.map((i) => (
              <option key={i.id} value={i.id}>
                {i.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Tipo de aula" name="tipo" error={errors.tipo}>
          <select id="tipo" name="tipo" defaultValue={aula?.tipo ?? "PRATICA"} className={inputClass}>
            {TIPO_AULA.map((t) => (
              <option key={t} value={t}>
                {TIPO_AULA_LABELS[t]}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Veículo (opcional para aula teórica)" name="veiculoId" error={errors.veiculoId}>
          <select id="veiculoId" name="veiculoId" defaultValue={aula?.veiculoId ?? ""} className={inputClass}>
            <option value="">Nenhum</option>
            {veiculos.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Data" name="data" error={errors.data}>
          <input id="data" name="data" type="date" defaultValue={toDateInput(aula?.data)} className={inputClass} required />
        </Field>

        <Field label="Status" name="status" error={errors.status}>
          <select id="status" name="status" defaultValue={aula?.status ?? "AGENDADA"} className={inputClass}>
            {STATUS_AULA.map((s) => (
              <option key={s} value={s}>
                {STATUS_AULA_LABELS[s]}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Hora de início" name="horaInicio" error={errors.horaInicio}>
          <input id="horaInicio" name="horaInicio" type="time" defaultValue={aula?.horaInicio ?? "08:00"} className={inputClass} required />
        </Field>

        <Field label="Hora de término" name="horaFim" error={errors.horaFim}>
          <input id="horaFim" name="horaFim" type="time" defaultValue={aula?.horaFim ?? "09:00"} className={inputClass} required />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Observações" name="observacoes" error={errors.observacoes}>
            <textarea id="observacoes" name="observacoes" defaultValue={aula?.observacoes ?? ""} rows={3} className={inputClass} />
          </Field>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <SubmitButton label={aula ? "Salvar alterações" : "Agendar aula"} />
        <LinkButton href={cancelHref} variant="secondary">
          Cancelar
        </LinkButton>
      </div>
    </form>
  );
}
