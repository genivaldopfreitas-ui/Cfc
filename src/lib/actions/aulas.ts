"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { aulaSchema } from "@/lib/validation";
import type { FormState } from "./alunos";

function parseAulaForm(formData: FormData) {
  return aulaSchema.safeParse({
    alunoId: formData.get("alunoId"),
    instrutorId: formData.get("instrutorId"),
    veiculoId: formData.get("veiculoId"),
    tipo: formData.get("tipo"),
    data: formData.get("data"),
    horaInicio: formData.get("horaInicio"),
    horaFim: formData.get("horaFim"),
    status: formData.get("status"),
    observacoes: formData.get("observacoes"),
  });
}

export async function createAula(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseAulaForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  if (parsed.data.horaFim <= parsed.data.horaInicio) {
    return { error: "A hora de término deve ser depois da hora de início.", fieldErrors: { horaFim: "Horário inválido" } };
  }

  await prisma.aula.create({
    data: {
      ...parsed.data,
      veiculoId: parsed.data.veiculoId || null,
      observacoes: parsed.data.observacoes || null,
      data: new Date(parsed.data.data),
    },
  });

  revalidatePath("/aulas");
  revalidatePath("/dashboard");
  redirect("/aulas");
}

export async function updateAula(id: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseAulaForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  if (parsed.data.horaFim <= parsed.data.horaInicio) {
    return { error: "A hora de término deve ser depois da hora de início.", fieldErrors: { horaFim: "Horário inválido" } };
  }

  await prisma.aula.update({
    where: { id },
    data: {
      ...parsed.data,
      veiculoId: parsed.data.veiculoId || null,
      observacoes: parsed.data.observacoes || null,
      data: new Date(parsed.data.data),
    },
  });

  revalidatePath("/aulas");
  revalidatePath("/dashboard");
  redirect("/aulas");
}

export async function deleteAula(id: string) {
  await prisma.aula.delete({ where: { id } });
  revalidatePath("/aulas");
  revalidatePath("/dashboard");
  redirect("/aulas");
}
