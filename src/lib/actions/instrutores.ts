"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { instrutorSchema } from "@/lib/validation";
import type { FormState } from "./alunos";

function parseInstrutorForm(formData: FormData) {
  return instrutorSchema.safeParse({
    nome: formData.get("nome"),
    cpf: (formData.get("cpf") as string)?.replace(/\D/g, ""),
    telefone: formData.get("telefone"),
    email: formData.get("email"),
    cnh: formData.get("cnh"),
    categorias: formData.getAll("categorias"),
    status: formData.get("status"),
  });
}

export async function createInstrutor(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseInstrutorForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  const existing = await prisma.instrutor.findUnique({ where: { cpf: parsed.data.cpf } });
  if (existing) {
    return { error: "Já existe um instrutor cadastrado com este CPF.", fieldErrors: { cpf: "CPF já cadastrado" } };
  }

  const instrutor = await prisma.instrutor.create({
    data: {
      ...parsed.data,
      email: parsed.data.email || null,
      categorias: parsed.data.categorias.join(","),
    },
  });

  revalidatePath("/instrutores");
  redirect(`/instrutores/${instrutor.id}`);
}

export async function updateInstrutor(id: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseInstrutorForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  const existing = await prisma.instrutor.findFirst({ where: { cpf: parsed.data.cpf, NOT: { id } } });
  if (existing) {
    return { error: "Já existe outro instrutor cadastrado com este CPF.", fieldErrors: { cpf: "CPF já cadastrado" } };
  }

  await prisma.instrutor.update({
    where: { id },
    data: {
      ...parsed.data,
      email: parsed.data.email || null,
      categorias: parsed.data.categorias.join(","),
    },
  });

  revalidatePath("/instrutores");
  revalidatePath(`/instrutores/${id}`);
  redirect(`/instrutores/${id}`);
}

export async function deleteInstrutor(id: string) {
  await prisma.instrutor.delete({ where: { id } });
  revalidatePath("/instrutores");
  redirect("/instrutores");
}
