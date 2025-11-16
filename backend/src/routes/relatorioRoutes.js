import { Router } from 'express'
import auth from '../middlewares/authMiddleware.js'

const router = Router()

// Controller de exemplo (por enquanto retorna um resumo fixo)
<<<<<<< HEAD
function relatorio(req, res) {
=======
function gerarRelatorio(req, res) {
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
  res.json({
    totalClientes: 10,
    totalMedicoes: 5,
    mensagem: "Relatório gerado com sucesso!"
  })
}

// Rota protegida com JWT
<<<<<<< HEAD
router.get('/', auth, relatorio)
=======
router.get('/', auth, gerarRelatorio)
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e

export default router

