import express from 'express'
import conexao from './config/db.js'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(express.json())

//Rotas
//Busca por Nome
app.get('/registros', async (req, res) => {
    const { atividade } = req.query

    try {
        if (atividade) {
            const sql = 'SELECT * FROM tbRegistrosDiarios WHERE atividade LIKE ?'
            const [linhas] = await conexao.query(sql, [`%${atividade}%`])

            if (linhas.length === 0) {
                return res.status(404).json({
                    mensagem: "Nenhuma atividade foi Encontrada."
                })
            }
            return res.json(linhas)
        }
        //Busca Todas as Atividades
        const [linhas] = await conexao.query('select * from tbRegistrosDiarios')
        res.json(linhas)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar as Atividades no Banco de Dados.'
        })
    }
})

//Busca por Código
app.get('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params

    try {
        const [linhas] = await
            conexao.query(
                'select * from tbRegistrosDiarios where codReg = ?', [codReg])
        if (linhas.length === 0) {
            return res.status(404).json({
                mensagem: 'Registro Diário não Encontrado.'
            })
        }
        res.json(linhas[0])
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar Registros Diários no Banco de Dados.'
        })
    }
})

//Inserindo Atividades nos Registros Diários
app.post('/registros', async (req, res) => {
    const { atividade, status_atv } = req.body
    try {
        const sql = 'INSERT into tbRegistrosDiarios(atividade, status_atv) VALUES ( ? ,  ? )'
        const [resultado] = await conexao.query(sql, [atividade, status_atv])
        res.status(201).json({
            mensagem: 'Registro Cadastrado com Sucesso.',
            registro: {
                codReg: resultado.insertId,
                atividade,
                status_atv,
            }
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Cadastrar Registros Diários.'
        })
    }
})

//Alterando os registros Diários
app.put('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params
    const { atividade, status_atv } = req.body

    try {
        const sql = 'UPDATE tbRegistrosDiarios SET atividade=?, status_atv=? WHERE codReg=?'
        const [resultado] = await conexao.query(sql, [atividade, status_atv, codReg])

        //affectedRows - Verifica se é possível alterar os valores de um Array
        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registro Diário não Encontrado para ser Alterado.'
            })
        }
        res.json({
            mensagem: 'Registro Diário Alterado com Sucesso.',
            registro: {
                codReg: Number(codReg),
                atividade,
                status_atv
            }
        })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Alterar o Registro Diário.'
        })
    }
})

//Apaga os Registros Diários Selecionados por Código
app.delete('/registros/:codReg', async (req, res) => {
    const { codReg } = req.params

    try {
        const sql = 'delete from tbRegistrosDiarios where codReg = ?'
        const [resultado] = await conexao.query(sql, [codReg])

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: 'Registro Diário não Encontrado para ser Excluído.'
            })
        }

        res.json({
            mensagem: 'Registro Diário Exluído com Sucesso',
            
        })

    } catch (error) {
        res.json({
            mensagem: 'Erro ao Excluir o Registro Diário.'
        })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`)
})
