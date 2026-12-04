import {json} from 'express';
import service from '../services/equipamentosServices.js'

async function listar(req, res) {
    try {
        const { nome_equip } = req.query
        const resultado = await service.listar(nome_equip)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados)
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar o Equipamento no Banco de Dados.'
        })
    }
}

async function listarPorId(req, res) {
    try {
        const { codEquip } = req.params
        const resultado = await service.listarPorId(codEquip)
        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json(resultado.dados) 
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Buscar os Equipamento no Banco de Dados.'
        })
    }
}

async function cadastrar(req, res) {
    try {
        const { nome_equip, quantidade, status_equip } = req.body
        const resultado = await service.cadastrar(nome_equip, quantidade, status_equip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.status(201).json({
            mensagem: 'Equipamento Cadastrado com Sucesso.',
            registro: resultado.dados
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Cadastrar o Equipamento.'
        })
    }
}

async function alterar(req, res) {
    try {
        const {codEquip} = req.params
        const {nome_equip, quantidade, status_equip} = req.body
        const resultado = await service.alterar(codEquip, nome_equip, quantidade, status_equip)

        if (resultado.erro) {
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
            mensagem: "Equipamento Alterado com Sucesso.",
            registro: resultado.dados
        })
    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Alterar o Equipamento.'
        })
    }
}

async function excluir(req, res) {
    try {
        const {codEquip} = req.params
        const resultado = await service.excluir(codEquip)
        if (resultado.erro){
            return res.status(resultado.status).json({
                mensagem: resultado.mensagem
            })
        }
        res.json({
                mensagem: 'Equipamento Exluído com Sucesso',
                
            })

    } catch (error) {
        res.status(500).json({
            mensagem: 'Erro ao Excluir o Equipamento.'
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