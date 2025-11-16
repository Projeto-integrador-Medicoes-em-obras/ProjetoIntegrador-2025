import { Router } from 'express'
<<<<<<< HEAD
import { registerEmpresa, loginEmpresa } from '../controllers/empresaController.js'
=======
import { registerEmpresa, loginEmpresa, updateEmpresa } from '../controllers/empresaController.js'
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e

const router = Router()

router.post('/register', registerEmpresa)
router.post('/login' , loginEmpresa)
<<<<<<< HEAD

=======
router.put('/', authMiddleware, updateEmpresa)
router.post('/logout', authMiddleware, logoutEmpresa)
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
export default router
