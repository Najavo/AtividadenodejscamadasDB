import {json} from 'express';
import service from '../services/registroServices.js'

async function listar(req, res) {
    try {
        const { atividade } = req.query
        const resultado = await service.listar(atividade)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar as Atividades no Banco de Dados.'
        })
    }
}

async function listarPorId(req, res) {
    try {
        const { codReg } = req.params
        const resultado = await service.listarPorId(codReg)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)  //Parte que estava faltando
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar os Registros Diários no Banco de Dados.'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { atividade, status_atv } = req.body
        const resultado = await service.cadastrar(atividade, status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Registro Cadastrado com Sucesso.',
            registro: resultado.dados
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Cadastrar Registros Diários.'
        })
    }
}

async function alterar(req, res) {
    try {
        const {codReg} = req.params
        const {atividade, status_atv} = req.body
        const resultado = await service.alterar(codReg, atividade, status_atv)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: "Registro Diário Alterado com Sucesso.",
            registro: resultado.dados
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Alterar Registros Diários.'
        })
    }
}

async function excluir(req, res) {
    try {
        const {codReg} = req.params
        const resultado = await service.excluir(codReg)
        if (resultado.erro){
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
                mensagem: 'Registro Diário Exluído com Sucesso',
                
            })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Excluir o Registro Diário.'
        })
    }
}

export default {
    listar,
    listarPorId,
    cadastrar,
    alterar,
    excluir

}