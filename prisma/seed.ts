import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function daysFromNow(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

async function main() {
  console.log("Limpando dados existentes...");
  await prisma.exame.deleteMany();
  await prisma.pagamento.deleteMany();
  await prisma.aula.deleteMany();
  await prisma.veiculo.deleteMany();
  await prisma.instrutor.deleteMany();
  await prisma.aluno.deleteMany();
  await prisma.user.deleteMany();

  console.log("Criando usuários...");
  const senhaHash = await bcrypt.hash("123456", 10);
  await prisma.user.createMany({
    data: [
      { name: "Administrador", email: "admin@autoescola.com", password: senhaHash, role: "ADMIN" },
      { name: "Secretaria", email: "secretaria@autoescola.com", password: senhaHash, role: "SECRETARIA" },
    ],
  });

  console.log("Criando instrutores...");
  const instrutor1 = await prisma.instrutor.create({
    data: {
      nome: "Carlos Mendes",
      cpf: "11122233344",
      telefone: "(11) 98888-1111",
      email: "carlos.mendes@autoescola.com",
      cnh: "12345678900",
      categorias: "A,B",
      status: "ATIVO",
    },
  });
  const instrutor2 = await prisma.instrutor.create({
    data: {
      nome: "Fernanda Souza",
      cpf: "22233344455",
      telefone: "(11) 98888-2222",
      email: "fernanda.souza@autoescola.com",
      cnh: "23456789011",
      categorias: "B,D",
      status: "ATIVO",
    },
  });
  const instrutor3 = await prisma.instrutor.create({
    data: {
      nome: "Roberto Lima",
      cpf: "33344455566",
      telefone: "(11) 98888-3333",
      email: "roberto.lima@autoescola.com",
      cnh: "34567890122",
      categorias: "B,C,E",
      status: "INATIVO",
    },
  });

  console.log("Criando veículos...");
  const veiculo1 = await prisma.veiculo.create({
    data: { placa: "ABC1D23", modelo: "Onix", marca: "Chevrolet", ano: 2022, categoria: "B", status: "ATIVO", quilometragem: 32000 },
  });
  const veiculo2 = await prisma.veiculo.create({
    data: { placa: "DEF4G56", modelo: "HB20", marca: "Hyundai", ano: 2021, categoria: "B", status: "ATIVO", quilometragem: 45210 },
  });
  const veiculo3 = await prisma.veiculo.create({
    data: { placa: "GHI7J89", modelo: "CG 160", marca: "Honda", ano: 2023, categoria: "A", status: "MANUTENCAO", quilometragem: 8500 },
  });

  console.log("Criando alunos...");
  const alunosData = [
    { nome: "João Pedro Alves", cpf: "10101010101", telefone: "(11) 91111-0001", email: "joao.alves@email.com", categoria: "B", status: "ATIVO", nascimento: -9500, matricula: -60 },
    { nome: "Maria Clara Silva", cpf: "20202020202", telefone: "(11) 91111-0002", email: "maria.clara@email.com", categoria: "A", status: "ATIVO", nascimento: -8200, matricula: -30 },
    { nome: "Pedro Henrique Souza", cpf: "30303030303", telefone: "(11) 91111-0003", email: "pedro.souza@email.com", categoria: "AB", status: "ATIVO", nascimento: -7600, matricula: -15 },
    { nome: "Ana Beatriz Costa", cpf: "40404040404", telefone: "(11) 91111-0004", email: "ana.costa@email.com", categoria: "B", status: "CONCLUIDO", nascimento: -10200, matricula: -180 },
    { nome: "Lucas Gabriel Ferreira", cpf: "50505050505", telefone: "(11) 91111-0005", email: "lucas.ferreira@email.com", categoria: "B", status: "TRANCADO", nascimento: -9000, matricula: -90 },
    { nome: "Juliana Martins", cpf: "60606060606", telefone: "(11) 91111-0006", email: "juliana.martins@email.com", categoria: "D", status: "ATIVO", nascimento: -11000, matricula: -45 },
    { nome: "Rafael Oliveira", cpf: "70707070707", telefone: "(11) 91111-0007", email: "rafael.oliveira@email.com", categoria: "B", status: "CANCELADO", nascimento: -8800, matricula: -120 },
    { nome: "Camila Rodrigues", cpf: "80808080808", telefone: "(11) 91111-0008", email: "camila.rodrigues@email.com", categoria: "A", status: "ATIVO", nascimento: -7900, matricula: -20 },
  ];

  const alunos = [];
  for (const a of alunosData) {
    const aluno = await prisma.aluno.create({
      data: {
        nome: a.nome,
        cpf: a.cpf,
        telefone: a.telefone,
        email: a.email,
        categoria: a.categoria,
        status: a.status,
        dataNascimento: daysFromNow(a.nascimento),
        dataMatricula: daysFromNow(a.matricula),
        endereco: "Rua das Flores, 123 - São Paulo/SP",
      },
    });
    alunos.push(aluno);
  }

  console.log("Criando aulas...");
  const instrutores = [instrutor1, instrutor2, instrutor3];
  const veiculos = [veiculo1, veiculo2, veiculo3];
  const tipos = ["TEORICA", "PRATICA"];
  const statusList = ["AGENDADA", "CONCLUIDA", "CANCELADA", "FALTA"];

  for (let i = 0; i < alunos.length; i++) {
    for (let j = 0; j < 3; j++) {
      const dayOffset = j === 0 ? -7 + i : j === 1 ? i : 3 + i;
      const tipo = tipos[(i + j) % 2];
      await prisma.aula.create({
        data: {
          alunoId: alunos[i].id,
          instrutorId: instrutores[(i + j) % 2].id,
          veiculoId: tipo === "PRATICA" ? veiculos[(i + j) % 2].id : null,
          tipo,
          data: daysFromNow(dayOffset),
          horaInicio: j % 2 === 0 ? "08:00" : "14:00",
          horaFim: j % 2 === 0 ? "09:00" : "15:00",
          status: dayOffset < 0 ? statusList[(i + j) % statusList.length] : "AGENDADA",
        },
      });
    }
  }

  console.log("Criando pagamentos...");
  for (let i = 0; i < alunos.length; i++) {
    for (let m = 0; m < 3; m++) {
      const vencimento = daysFromNow(-30 * (2 - m) + i);
      const pago = m < 2;
      await prisma.pagamento.create({
        data: {
          alunoId: alunos[i].id,
          descricao: `Mensalidade ${m + 1}/3`,
          valor: 350 + (i % 3) * 25,
          dataVencimento: vencimento,
          dataPagamento: pago ? vencimento : null,
          status: pago ? "PAGO" : vencimento < new Date() ? "ATRASADO" : "PENDENTE",
          formaPagamento: pago ? (i % 2 === 0 ? "PIX" : "CARTAO_CREDITO") : null,
        },
      });
    }
  }

  console.log("Criando exames...");
  for (let i = 0; i < alunos.length; i++) {
    await prisma.exame.create({
      data: {
        alunoId: alunos[i].id,
        tipo: "TEORICO",
        data: daysFromNow(-20 + i),
        tentativa: 1,
        resultado: i % 4 === 0 ? "REPROVADO" : "APROVADO",
      },
    });
    if (i % 4 !== 0) {
      await prisma.exame.create({
        data: {
          alunoId: alunos[i].id,
          tipo: "PRATICO",
          data: daysFromNow(5 + i),
          tentativa: 1,
          resultado: "AGENDADO",
        },
      });
    }
  }

  console.log("Seed concluído com sucesso!");
  console.log("Login: admin@autoescola.com / senha: 123456");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
