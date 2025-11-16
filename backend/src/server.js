import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

<<<<<<< HEAD
import usuarioRoutes  from './routes/usuarioRoutes.js'
=======

>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
import clienteRoutes  from './routes/clienteRoutes.js'
import medicaoRoutes  from './routes/medicaoRoutes.js'
import relatorioRoutes from './routes/relatorioRoutes.js'
import empresaRoutes from './routes/empresaRoutes.js';
import enderecoRoutes from './routes/enderecoRoutes.js'
<<<<<<< HEAD
=======
import funcionarioRoutes from './routes/funcionarioRoutes.js'
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

<<<<<<< HEAD
app.use('/usuarios', usuarioRoutes)
=======

>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
app.use('/clientes', clienteRoutes)
app.use('/medicoes', medicaoRoutes)
app.use('/relatorios', relatorioRoutes)
app.use('/empresas', empresaRoutes)
app.use('/enderecos', enderecoRoutes)
<<<<<<< HEAD
=======
app.use('/funcionarios', funcionarioRoutes)
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e

const PORT = process.env.PORT || 8080
app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`))


