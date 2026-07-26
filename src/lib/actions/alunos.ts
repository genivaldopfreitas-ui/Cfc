"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { alunoSchema } from "@/lib/validation";

export type FormState = { error?: string; fieldErrors?: Record<string, string> } | null;

function parseAlunoForm(formData: FormData) {
  return alunoSchema.safeParse({
    nome: formData.get("nome"),
    cpf: (formData.get("cpf") as string)?.replace(/\D/g, ""),
    rg: formData.get("rg"),
    dataNascimento: formData.get("dataNascimento"),
    telefone: formData.get("telefone"),
    email: formData.get("email"),
    endereco: formData.get("endereco"),
    categoria: formData.get("categoria"),
    status: formData.get("status"),
    dataMatricula: formData.get("dataMatricula"),
    observacoes: formData.get("observacoes"),
  });
}

export async function createAluno(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseAlunoForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  const existing = await prisma.aluno.findUnique({ where: { cpf: parsed.data.cpf } });
  if (existing) {
    return { error: "Já existe um aluno cadastrado com este CPF.", fieldErrors: { cpf: "CPF já cadastrado" } };
  }

  const aluno = await prisma.aluno.create({
    data: {
      ...parsed.data,
      rg: parsed.data.rg || null,
      email: parsed.data.email || null,
      endereco: parsed.data.endereco || null,
      observacoes: parsed.data.observacoes || null,
      dataNascimento: new Date(parsed.data.dataNascimento),
      dataMatricula: new Date(parsed.data.dataMatricula),
    },
  });

  revalidatePath("/alunos");
  redirect(`/alunos/${aluno.id}`);
}

export async function updateAluno(id: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseAlunoForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  const existing = await prisma.aluno.findFirst({ where: { cpf: parsed.data.cpf, NOT: { id } } });
  if (existing) {
    return { error: "Já existe outro aluno cadastrado com este CPF.", fieldErrors: { cpf: "CPF já cadastrado" } };
  }

  await prisma.aluno.update({
    where: { id },
    data: {
      ...parsed.data,
      rg: parsed.data.rg || null,
      email: parsed.data.email || null,
      endereco: parsed.data.endereco || null,
      observacoes: parsed.data.observacoes || null,
      dataNascimento: new Date(parsed.data.dataNascimento),
      dataMatricula: new Date(parsed.data.dataMatricula),
    },
  });

  revalidatePath("/alunos");
  revalidatePath(`/alunos/${id}`);
  redirect(`/alunos/${id}`);
}

export async function deleteAluno(id: string) {
  await prisma.aluno.delete({ where: { id } });
  revalidatePath("/alunos");
  redirect("/alunos");
}
