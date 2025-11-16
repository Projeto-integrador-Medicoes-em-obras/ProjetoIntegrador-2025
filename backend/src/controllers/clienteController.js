<<<<<<< HEAD
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


// 📌 Criar cliente
export async function criarCliente(req, res) {
  try {
    const { nome, telefone, endereco, observacao } = req.body;

    if (!nome || !telefone || !endereco) {
      return res.status(400).json({ erro: "Preencha nome, telefone e endereço" });
    }

    const empresaId = req.user.id; // <-- Pegamos do token

    const cliente = await prisma.cliente.create({
      data: {
        nome,
        telefone,
        observacao,
        empresaId,
        enderecos: {
          create: [
            {
              logradouro: endereco.logradouro,
              bairro: endereco.bairro,
              cidade: endereco.cidade,
              cep: endereco.cep
            }
          ]
=======
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

export async function listarClientes(req, res) {
  const clientes = await prisma.cliente.findMany({
    where: { empresaId: req.user.id },
    include: { enderecos: true }
  });
  res.json(clientes);
}

export async function criarCliente(req, res) {
  const { nome, telefone, endereco } = req.body;

  if (!nome || !telefone || !endereco) {
    return res.status(400).json({ erro: "Preencha nome, telefone e endereço" });
  }

  try {
    const novoCliente = await prisma.cliente.create({
      data: {
        nome,
        telefone,
        empresa: { connect: { id: req.user.id } },
        enderecos: {
          create: [ endereco ]
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
        }
      },
      include: { enderecos: true }
    });
<<<<<<< HEAD

    res.status(201).json(cliente);
  } catch (err) {
    console.error(err);
=======
    res.status(201).json(novoCliente);
  } catch (err) {
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
    res.status(500).json({ erro: err.message });
  }
}

<<<<<<< HEAD


// 📌 Listar clientes apenas da empresa logada
export async function listarClientes(req, res) {
  try {
    const empresaId = req.user.id;

    const clientes = await prisma.cliente.findMany({
      where: { empresaId },
      include: { enderecos: true }
    });

    res.json(clientes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao listar clientes" });
  }
}



// 📌 Atualizar cliente
export async function atualizarCliente(req, res) {
  try {
    const { id } = req.params;
    const { nome, telefone, observacao, endereco } = req.body;

    const cliente = await prisma.cliente.update({
      where: { id: Number(id) },
      data: {
        nome,
        telefone,
        observacao,
        enderecos: {
          update: {
            where: { id: endereco.id }, // ID do endereço existente
            data: {
              logradouro: endereco.logradouro,
              bairro: endereco.bairro,
              cidade: endereco.cidade,
              cep: endereco.cep
            }
          }
        }
      },
      include: { enderecos: true }
    });

    res.json(cliente);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: error.message });
  }
}



// 📌 Deletar cliente (com delete em cascata no endereço)
export async function deletarCliente(req, res) {
  try {
    const { id } = req.params;

    await prisma.cliente.delete({
      where: { id: Number(id) }
    });

    res.json({ mensagem: "Cliente deletado com sucesso" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ erro: "Erro ao excluir cliente (verifique vínculos)" });
  }
}
=======
export async function atualizarCliente(req, res) {
  const { id } = req.params;
  const { nome, telefone, observacao } = req.body;

  try {
    const cliente = await prisma.cliente.update({
      where: { id: Number(id) },
      data: { nome, telefone, observacao }
    });
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
}

export async function deletarCliente(req, res) {
  const { id } = req.params;
  try {
    await prisma.cliente.delete({ where: { id: Number(id) } });
    res.json({ mensagem: "Cliente deletado com sucesso" });
  } catch (err) {
    res.status(400).json({ erro: "Erro ao excluir cliente" });
  }
}
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
