<<<<<<< HEAD
import { Router } from 'express';
import auth from '../middlewares/authMiddleware.js';
import {
  criarMedicao,
  listarMedicoes,
  atualizarStatus,
  concluirMedicao,
  excluirMedicao
} from '../controllers/medicaoController.js';

const router = Router();

/*
  ROTAS DE MEDIÇÃO
  Todas protegidas pelo middleware de autenticação
*/

// LISTAR todas as medições da empresa
router.get('/', auth, listarMedicoes);

// CRIAR medição
router.post('/', auth, criarMedicao);

// ATUALIZAR somente o status da medição
router.patch('/:id/status', auth, atualizarStatus);

// CONCLUIR medição (adicionar altura, largura, observação e mudar status para "concluída")
router.put('/:id/concluir', auth, concluirMedicao);

// EXCLUIR medição
router.delete('/:id', auth, excluirMedicao);

// EXPORTA AS ROTAS
export default router;
=======
import { Router } from 'express'
import auth from '../middlewares/authMiddleware.js'
import {
  criarMedicao,
  listarMedicoes,
  editarMedicao,
  excluirMedicao,
  atualizarStatus
} from '../controllers/medicaoController.js'

const router = Router()

router.get('/', auth, listarMedicoes)
router.post('/', auth, criarMedicao)
router.put('/:id', auth, editarMedicao)
router.delete('/:id', auth, excluirMedicao)
router.patch('/:id/status', auth, atualizarStatus)

export default router
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
