import {json} from 'express';
import service from '../services/instrutoresServices.js'

async function listar(req, res) {
    try {
        const { nome_inst } = req.query
        const resultado = await service.listar(nome_inst)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar o instrutor no Banco de Dados.'
        })
    }
}

async function listarPorId(req, res) {
    try {
        const { codInst } = req.params
        const resultado = await service.listarPorId(codInst)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados) 
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar os Instrutores no Banco de Dados.'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { nome_inst, especialidade, telefone } = req.body
        const resultado = await service.cadastrar(nome_inst, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Instrutor Cadastrado com Sucesso.',
            registro: resultado.dados
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Cadastrar o Instrutor.'
        })
    }
}

async function alterar(req, res) {
    try {
        const {codInst} = req.params
        const {nome_inst, especialidade, telefone} = req.body
        const resultado = await service.alterar(codInst, nome_inst, especialidade, telefone)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: "Instrutor Alterado com Sucesso.",
            registro: resultado.dados
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Alterar o Instrutor.'
        })
    }
}

async function excluir(req, res) {
    try {
        const {codInst} = req.params
        const resultado = await service.excluir(codInst)
        if (resultado.erro){
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
                mensagem: 'Instrutor Exluído com Sucesso',
                
            })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Excluir o Instrutor.'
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