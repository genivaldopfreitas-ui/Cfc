"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { veiculoSchema } from "@/lib/validation";
import type { FormState } from "./alunos";

function parseVeiculoForm(formData: FormData) {
  return veiculoSchema.safeParse({
    placa: (formData.get("placa") as string)?.toUpperCase().replace(/\s/g, ""),
    modelo: formData.get("modelo"),
    marca: formData.get("marca"),
    ano: formData.get("ano"),
    categoria: formData.get("categoria"),
    status: formData.get("status"),
    quilometragem: formData.get("quilometragem"),
  });
}

export async function createVeiculo(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseVeiculoForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  const existing = await prisma.veiculo.findUnique({ where: { placa: parsed.data.placa } });
  if (existing) {
    return { error: "Já existe um veículo cadastrado com esta placa.", fieldErrors: { placa: "Placa já cadastrada" } };
  }

  const veiculo = await prisma.veiculo.create({ data: parsed.data });

  revalidatePath("/veiculos");
  redirect(`/veiculos/${veiculo.id}`);
}

export async function updateVeiculo(id: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parseVeiculoForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  const existing = await prisma.veiculo.findFirst({ where: { placa: parsed.data.placa, NOT: { id } } });
  if (existing) {
    return { error: "Já existe outro veículo cadastrado com esta placa.", fieldErrors: { placa: "Placa já cadastrada" } };
  }

  await prisma.veiculo.update({ where: { id }, data: parsed.data });

  revalidatePath("/veiculos");
  revalidatePath(`/veiculos/${id}`);
  redirect(`/veiculos/${id}`);
}

export async function deleteVeiculo(id: string) {
  await prisma.veiculo.delete({ where: { id } });
  revalidatePath("/veiculos");
  redirect("/veiculos");
}
