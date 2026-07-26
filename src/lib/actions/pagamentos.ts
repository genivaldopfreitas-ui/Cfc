"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { pagamentoSchema } from "@/lib/validation";
import type { FormState } from "./alunos";

function parsePagamentoForm(formData: FormData) {
  return pagamentoSchema.safeParse({
    alunoId: formData.get("alunoId"),
    descricao: formData.get("descricao"),
    valor: formData.get("valor"),
    dataVencimento: formData.get("dataVencimento"),
    dataPagamento: formData.get("dataPagamento"),
    status: formData.get("status"),
    formaPagamento: formData.get("formaPagamento"),
    observacoes: formData.get("observacoes"),
  });
}

export async function createPagamento(_prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parsePagamentoForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  await prisma.pagamento.create({
    data: {
      ...parsed.data,
      formaPagamento: parsed.data.formaPagamento || null,
      observacoes: parsed.data.observacoes || null,
      dataVencimento: new Date(parsed.data.dataVencimento),
      dataPagamento: parsed.data.dataPagamento ? new Date(parsed.data.dataPagamento) : null,
    },
  });

  revalidatePath("/financeiro");
  revalidatePath("/dashboard");
  redirect("/financeiro");
}

export async function updatePagamento(id: string, _prevState: FormState, formData: FormData): Promise<FormState> {
  const parsed = parsePagamentoForm(formData);
  if (!parsed.success) {
    return { error: "Verifique os campos destacados.", fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string> };
  }

  await prisma.pagamento.update({
    where: { id },
    data: {
      ...parsed.data,
      formaPagamento: parsed.data.formaPagamento || null,
      observacoes: parsed.data.observacoes || null,
      dataVencimento: new Date(parsed.data.dataVencimento),
      dataPagamento: parsed.data.dataPagamento ? new Date(parsed.data.dataPagamento) : null,
    },
  });

  revalidatePath("/financeiro");
  revalidatePath("/dashboard");
  redirect("/financeiro");
}

export async function marcarComoPago(id: string) {
  await prisma.pagamento.update({
    where: { id },
    data: { status: "PAGO", dataPagamento: new Date() },
  });
  revalidatePath("/financeiro");
  revalidatePath("/dashboard");
}

export async function deletePagamento(id: string) {
  await prisma.pagamento.delete({ where: { id } });
  revalidatePath("/financeiro");
  revalidatePath("/dashboard");
  redirect("/financeiro");
}
