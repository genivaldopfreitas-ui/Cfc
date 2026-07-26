export const ROLES = ["ADMIN", "SECRETARIA", "INSTRUTOR"] as const;
export const ROLE_LABELS: Record<(typeof ROLES)[number], string> = {
  ADMIN: "Administrador",
  SECRETARIA: "Secretaria",
  INSTRUTOR: "Instrutor",
};

export const CATEGORIAS_CNH = ["A", "B", "AB", "C", "D", "E"] as const;

export const ALUNO_STATUS = ["ATIVO", "CONCLUIDO", "CANCELADO", "TRANCADO"] as const;
export const ALUNO_STATUS_LABELS: Record<(typeof ALUNO_STATUS)[number], string> = {
  ATIVO: "Ativo",
  CONCLUIDO: "Concluído",
  CANCELADO: "Cancelado",
  TRANCADO: "Trancado",
};
export const ALUNO_STATUS_COLORS: Record<(typeof ALUNO_STATUS)[number], string> = {
  ATIVO: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  CONCLUIDO: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  CANCELADO: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  TRANCADO: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
};

export const INSTRUTOR_STATUS = ["ATIVO", "INATIVO"] as const;
export const INSTRUTOR_STATUS_LABELS: Record<(typeof INSTRUTOR_STATUS)[number], string> = {
  ATIVO: "Ativo",
  INATIVO: "Inativo",
};

export const VEICULO_STATUS = ["ATIVO", "MANUTENCAO", "INATIVO"] as const;
export const VEICULO_STATUS_LABELS: Record<(typeof VEICULO_STATUS)[number], string> = {
  ATIVO: "Ativo",
  MANUTENCAO: "Em manutenção",
  INATIVO: "Inativo",
};
export const VEICULO_STATUS_COLORS: Record<(typeof VEICULO_STATUS)[number], string> = {
  ATIVO: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  MANUTENCAO: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  INATIVO: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
};

export const TIPO_AULA = ["TEORICA", "PRATICA"] as const;
export const TIPO_AULA_LABELS: Record<(typeof TIPO_AULA)[number], string> = {
  TEORICA: "Teórica",
  PRATICA: "Prática",
};

export const STATUS_AULA = ["AGENDADA", "CONCLUIDA", "CANCELADA", "FALTA"] as const;
export const STATUS_AULA_LABELS: Record<(typeof STATUS_AULA)[number], string> = {
  AGENDADA: "Agendada",
  CONCLUIDA: "Concluída",
  CANCELADA: "Cancelada",
  FALTA: "Falta",
};
export const STATUS_AULA_COLORS: Record<(typeof STATUS_AULA)[number], string> = {
  AGENDADA: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  CONCLUIDA: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  CANCELADA: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  FALTA: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
};

export const STATUS_PAGAMENTO = ["PENDENTE", "PAGO", "ATRASADO", "CANCELADO"] as const;
export const STATUS_PAGAMENTO_LABELS: Record<(typeof STATUS_PAGAMENTO)[number], string> = {
  PENDENTE: "Pendente",
  PAGO: "Pago",
  ATRASADO: "Atrasado",
  CANCELADO: "Cancelado",
};
export const STATUS_PAGAMENTO_COLORS: Record<(typeof STATUS_PAGAMENTO)[number], string> = {
  PENDENTE: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
  PAGO: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  ATRASADO: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  CANCELADO: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
};

export const FORMA_PAGAMENTO = [
  "DINHEIRO",
  "PIX",
  "CARTAO_CREDITO",
  "CARTAO_DEBITO",
  "BOLETO",
  "TRANSFERENCIA",
] as const;
export const FORMA_PAGAMENTO_LABELS: Record<(typeof FORMA_PAGAMENTO)[number], string> = {
  DINHEIRO: "Dinheiro",
  PIX: "Pix",
  CARTAO_CREDITO: "Cartão de crédito",
  CARTAO_DEBITO: "Cartão de débito",
  BOLETO: "Boleto",
  TRANSFERENCIA: "Transferência",
};

export const TIPO_EXAME = ["TEORICO", "PRATICO"] as const;
export const TIPO_EXAME_LABELS: Record<(typeof TIPO_EXAME)[number], string> = {
  TEORICO: "Teórico (DETRAN)",
  PRATICO: "Prático (direção)",
};

export const RESULTADO_EXAME = ["AGENDADO", "APROVADO", "REPROVADO"] as const;
export const RESULTADO_EXAME_LABELS: Record<(typeof RESULTADO_EXAME)[number], string> = {
  AGENDADO: "Agendado",
  APROVADO: "Aprovado",
  REPROVADO: "Reprovado",
};
export const RESULTADO_EXAME_COLORS: Record<(typeof RESULTADO_EXAME)[number], string> = {
  AGENDADO: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
  APROVADO: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
  REPROVADO: "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
};
