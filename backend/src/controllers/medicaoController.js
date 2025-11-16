import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

<<<<<<< HEAD

// Função para converter "dd/mm/yyyy hh:mm" → Date
function parseDataAgendada(dataString) {
  try {
    const [data, hora] = dataString.split(' ');
    const [dia, mes, ano] = data.split('/');
    const [horaStr, minutoStr] = hora.split(':');

    return new Date(`${ano}-${mes}-${dia}T${horaStr}:${minutoStr}:00Z`);
  } catch (err) {
    console.error("Erro ao converter data:", err);
    return null;
  }
}


/* ============================================================
   LISTAR MEDIÇÕES
   ============================================================ */
export async function listarMedicoes(req, res) {
  try {
    const empresaId = req.user?.empresaId; // caso exista no token

    const medicoes = await prisma.medicao.findMany({
      where: empresaId ? { empresaId } : {},
      include: {
        cliente: true,
        endereco: true
      },
      orderBy: { id: 'desc' }
    });

    res.json(medicoes);

  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: "Erro ao listar medições" });
  }
}


/* ============================================================
   CRIAR MEDIÇÃO
   ============================================================ */
export async function criarMedicao(req, res) {
  const { clienteId, enderecoId, descricao, dataAgendada, status } = req.body;

  if (!clienteId || !enderecoId || !descricao || !dataAgendada) {
    return res.status(400).json({
      erro: "Preencha clienteId, enderecoId, descricao e dataAgendada"
    });
  }

  try {
    const dataConvertida = parseDataAgendada(dataAgendada);
=======
// Criar medição
export async function criarMedicao(req, res) {
  try {
    const { clienteId, enderecoId, status, dataAgendada } = req.body;

    // Converter a data recebida para um objeto Date
    const dataFormatada = dataAgendada ? new Date(dataAgendada) : null;
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e

    const medicao = await prisma.medicao.create({
      data: {
        clienteId: Number(clienteId),
        enderecoId: Number(enderecoId),
<<<<<<< HEAD
        observacao: descricao,
        dataAgendada: dataConvertida,
        status: status || 'pendente',
        empresaId: req.user.empresaId // caso esteja usando multiempresa
      }
    });

    res.status(201).json(medicao);

  } catch (err) {
    console.error("Erro ao cadastrar medição:", err);
    res.status(500).json({ erro: "Erro ao cadastrar medição" });
  }
}


/* ============================================================
   ATUALIZAR STATUS (PATCH)
   ============================================================ */
=======
        status: status || 'pendente',
        dataAgendada: dataFormatada
      }
    });

    const concluida = await prisma.medicao.update({
      where:{id:1},
      data:{status: 'Concluido'}
    })

    res.status(201).json(medicao);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao criar medição' });
  }
}

// Listar medições
export async function listarMedicoes(req, res) {
  try {
    const medicoes = await prisma.medicao.findMany({
      include: { cliente: true, endereco: true }
    });
    res.json(medicoes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ erro: 'Erro ao listar medições' });
  }
}

// Atualizar status
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
export async function atualizarStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;

<<<<<<< HEAD
  if (!status) {
    return res.status(400).json({ erro: "Informe o status" });
  }

=======
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
  try {
    const medicao = await prisma.medicao.update({
      where: { id: Number(id) },
      data: { status }
    });
<<<<<<< HEAD

    res.json(medicao);

  } catch (err) {
    console.error("Erro ao atualizar status:", err);
    res.status(400).json({ erro: "Erro ao atualizar status" });
  }
}


/* ============================================================
   CONCLUIR MEDIÇÃO (PUT)
   Adiciona: largura, altura, observação e status="concluída"
   ============================================================ */
export async function concluirMedicao(req, res) {
  const { id } = req.params;
  const { largura, altura, observacao } = req.body;
=======
    res.json(medicao);
  } catch (err) {
    console.error(err);
    res.status(400).json({ erro: 'Erro ao atualizar status da medição' });
  }
}

// Concluir medição (atualizar medidas e observação)
export async function concluirMedicao(req, res) {
  const { id } = req.params;
  const { altura, largura, observacao } = req.body;
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e

  try {
    const medicao = await prisma.medicao.update({
      where: { id: Number(id) },
      data: {
<<<<<<< HEAD
        largura: largura ? Number(largura) : null,
        altura: altura ? Number(altura) : null,
        observacao: observacao || undefined,
        status: "concluída"
      }
    });

    res.json(medicao);

  } catch (err) {
    console.error("Erro ao concluir medição:", err);
    res.status(400).json({ erro: "Erro ao concluir medição" });
  }
}


/* ============================================================
   EXCLUIR MEDIÇÃO
   ============================================================ */
=======
        altura: altura ? Number(altura) : null,
        largura: largura ? Number(largura) : null,
        observacao,
        status: 'concluido'
      }
    });
    res.json(medicao);
  } catch (err) {
    console.error(err);
    res.status(400).json({ erro: 'Erro ao concluir medição' });
  }
}

// Excluir medição
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
export async function excluirMedicao(req, res) {
  const { id } = req.params;

  try {
<<<<<<< HEAD
    await prisma.medicao.delete({
      where: { id: Number(id) }
    });

    res.json({ mensagem: "Medição excluída com sucesso" });

  } catch (err) {
    console.error("Erro ao excluir medição:", err);
    res.status(400).json({ erro: "Erro ao excluir medição" });
  }
}

=======
    await prisma.medicao.delete({ where: { id: Number(id) } });
    res.json({ mensagem: 'Medição removida com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(400).json({ erro: 'Erro ao excluir medição' });
  }
}
  
  

  
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
