import { z } from "zod";
import {
  CATEGORIAS_CNH,
  ALUNO_STATUS,
  INSTRUTOR_STATUS,
  VEICULO_STATUS,
  TIPO_AULA,
  STATUS_AULA,
  STATUS_PAGAMENTO,
  FORMA_PAGAMENTO,
  TIPO_EXAME,
  RESULTADO_EXAME,
} from "./constants";

const cpfRegex = /^\d{11}$|^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

export const alunoSchema = z.object({
  nome: z.string().min(3, "Informe o nome completo"),
  cpf: z.string().regex(cpfRegex, "CPF inválido (use 11 dígitos)"),
  rg: z.string().optional().or(z.literal("")),
  dataNascimento: z.string().min(1, "Informe a data de nascimento"),
  telefone: z.string().min(8, "Informe um telefone válido"),
  email: z.string().email("E-mail inválido").optional().or(z.literal("")),
  endereco: z.string().optional().or(z.literal("")),
  categoria: z.enum(CATEGORIAS_CNH),
  status: z.enum(ALUNO_STATUS),
  dataMatricula: z.string().min(1),
  observacoes: z.string().optional().or(z.literal("")),
});
export type AlunoInput = z.infer<typeof alunoSchema>;

export const instrutorSchema = z.object({
  nome: z.string().min(3, "Informe o nome completo"),
  cpf: z.string().regex(cpfRegex, "CPF inválido (use 11 dígitos)"),
  telefone: z.string().min(8, "Informe um telefone válido"),
  email: z.string().email("E-mail inválido").optional().or(z.literal("")),
  cnh: z.string().min(5, "Informe o número da CNH"),
  categorias: z.array(z.enum(CATEGORIAS_CNH)).min(1, "Selecione ao menos uma categoria"),
  status: z.enum(INSTRUTOR_STATUS),
});
export type InstrutorInput = z.infer<typeof instrutorSchema>;

export const veiculoSchema = z.object({
  placa: z.string().min(7, "Placa inválida").max(8),
  modelo: z.string().min(1, "Informe o modelo"),
  marca: z.string().min(1, "Informe a marca"),
  ano: z.coerce.number().int().min(1980).max(2100),
  categoria: z.enum(CATEGORIAS_CNH),
  status: z.enum(VEICULO_STATUS),
  quilometragem: z.coerce.number().int().min(0),
});
export type VeiculoInput = z.infer<typeof veiculoSchema>;

export const aulaSchema = z.object({
  alunoId: z.string().min(1, "Selecione o aluno"),
  instrutorId: z.string().min(1, "Selecione o instrutor"),
  veiculoId: z.string().optional().or(z.literal("")),
  tipo: z.enum(TIPO_AULA),
  data: z.string().min(1, "Informe a data"),
  horaInicio: z.string().min(1, "Informe a hora de início"),
  horaFim: z.string().min(1, "Informe a hora de término"),
  status: z.enum(STATUS_AULA),
  observacoes: z.string().optional().or(z.literal("")),
});
export type AulaInput = z.infer<typeof aulaSchema>;

export const pagamentoSchema = z.object({
  alunoId: z.string().min(1, "Selecione o aluno"),
  descricao: z.string().min(1, "Informe a descrição"),
  valor: z.coerce.number().positive("Informe um valor válido"),
  dataVencimento: z.string().min(1, "Informe a data de vencimento"),
  dataPagamento: z.string().optional().or(z.literal("")),
  status: z.enum(STATUS_PAGAMENTO),
  formaPagamento: z.enum(FORMA_PAGAMENTO).optional().or(z.literal("")),
  observacoes: z.string().optional().or(z.literal("")),
});
export type PagamentoInput = z.infer<typeof pagamentoSchema>;

export const exameSchema = z.object({
  alunoId: z.string().min(1, "Selecione o aluno"),
  tipo: z.enum(TIPO_EXAME),
  data: z.string().min(1, "Informe a data"),
  tentativa: z.coerce.number().int().min(1),
  resultado: z.enum(RESULTADO_EXAME),
  observacoes: z.string().optional().or(z.literal("")),
});
export type ExameInput = z.infer<typeof exameSchema>;

export const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(1, "Informe a senha"),
});
