import { Router } from "express"
import auth from "../middlewares/authMiddleware.js"
import { 
  criarEndereco,
  listarEnderecos,
  buscarEndereco,
  listarEnderecosPorCliente,
  deletarEndereco
} from "../controllers/enderecoController.js"

const router = Router()

router.post("/", auth, criarEndereco)
router.get("/", auth, listarEnderecos)
router.get("/search", auth, buscarEndereco)
router.get("/cliente/:id", auth, listarEnderecosPorCliente)
router.delete("/:id", auth, deletarEndereco);
export default router