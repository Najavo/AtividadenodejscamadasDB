import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

//Criação do 'Pool' (Função de Objeto)
const conexao = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_DATA
})

//Exportando a Criação do 'Pool'
export default conexao