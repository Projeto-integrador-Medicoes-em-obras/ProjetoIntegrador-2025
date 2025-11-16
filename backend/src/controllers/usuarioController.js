import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs' // mais estável no Windows
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export const register = async (req, res) => {
  try {
    const { nome, email, senha } = req.body

    if (!nome || !email || !senha) {
      return res.status(400).json({ erro: 'Preencha nome, email e senha' })
    }

    // Verifica se já existe usuário
    const existente = await prisma.usuario.findUnique({
      where: { email }
    })
    if (existente) {
      return res.status(400).json({ erro: 'Usuário já existe' })
    }

    // Criptografa senha
    const senhaHash = await bcrypt.hash(senha, 8)

    const usuario = await prisma.usuario.create({
      data: { nome, email, senha: senhaHash }
    })

    return res.status(201).json(usuario)
  } catch (error) {
    console.error(error)
    res.status(500).json({ erro: 'Erro interno ao registrar usuário' })
  }
}

export const login = async (req, res) => {
  

}
 

