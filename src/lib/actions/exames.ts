"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { exameSchema } from "@/lib/validation";
import type { FormState } from "./alunos";

function parseExameForm(formData: FormData) {
  return exameSchema.safeParse({
    alunoId: formData.get("alunoId"),
    tipo: formData.get("tipo"),
    data: formData.get("data"),
    tentativa: formData.get("tentativa"),
    resultado: formData.get("resultado"),
    observacoes: formData.get("observacoes"),
  });
}

export async function createExame(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseExameForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  await prisma.exame.create({
    data: {
      ...parsed.data,
      observacoes: parsed.data.observacoes || null,
      data: new Date(parsed.data.data),
    },
  });

  revalidatePath("/exames");
  revalidatePath("/dashboard");
  redirect("/exames");
}

export async function updateExame(id: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseExameForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  await prisma.exame.update({
    where: { id },
    data: {
      ...parsed.data,
      observacoes: parsed.data.observacoes || null,
      data: new Date(parsed.data.data),
    },
  });

  revalidatePath("/exames");
  revalidatePath("/dashboard");
  redirect("/exames");
}

export async function deleteExame(id: string) {
  await prisma.exame.delete({ where: { id } });
  revalidatePath("/exames");
  revalidatePath("/dashboard");
  redirect("/exames");
}
