import repository from '../repository/equipamentosRepository.js'

async function listar(nome_equip) {
    if (nome_equip) {
        const linhas = await repository.buscarPorNome(nome_equip)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum Equipamento foi Encontrado'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}
async function listarPorId(codEquip) {
    const registro = await repository.buscarPorId(codEquip)
    if (!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento não Encontrado.'
        }
    }
    return { dados: registro }
}
async function cadastrar(nome_equip, quantidade, status_equip) {
    if (!nome_equip) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Erro ao Cadastrar o Equipamento.'
        }
    }
    const novoRegistro = await repository.inserir(nome_equip, quantidade, status_equip)
    return { dados: novoRegistro }
}
async function alterar(codEquip, nome_equip, quantidade, status_equip) {
    const atualizado = await repository.atualizar(codEquip, nome_equip, quantidade, status_equip)
    if(!atualizado){
        return {
            erro: true,
            status: 404,
            mensagem: 'Equipamento não Encontrado para ser Alterado.'
        }
    }
    return {
        dados: {
            codEquip: Number(codEquip),
            nome_equip,
            quantidade,
            status_equip
        }
    }
}
async function excluir(codEquip) {
    const excluido = await repository.deletar(codEquip)
    if(!codEquip){
        return {
            erro: true,
            status:404,
            mensagem: 'Equipamento não Encontrado para ser Excluído.'
        }
    }
    return{
        erro: false
    }
}

export default {
    listar,
    listarPorId,
    cadastrar,
    alterar,
    excluir
}