import express from 'express'
import dotenv from 'dotenv'
import registrosRoutes from './routes/registrosRoutes.js'
import instrutoresRoutes from './routes/instrutoresRoutes.js'
import equipamentosRoutes from './routes/equipamentosRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

//Registros Diários:
app.use('/registros', registrosRoutes)

//Instrutores
app.use('/instrutores', instrutoresRoutes)

//Equipamentos
app.use('/equipamentos', equipamentosRoutes)


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
