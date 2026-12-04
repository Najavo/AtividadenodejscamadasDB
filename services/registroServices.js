import repository from '../repository/registrosRepository.js'

async function listar(atividade) {
    if (atividade) {
        const linhas = await repository.buscarPorNome(atividade)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhuma Atividade foi Encontrada'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}
async function listarPorId(codReg) {
    const registro = await repository.buscarPorId(codReg)
    if (!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro Diário não Encontrado.'
        }
    }
    return { dados: registro }
}
async function cadastrar(atividade, status_atv) {
    if (!atividade) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Erro ao Cadastrar o Registro.'
        }
    }
    const novoRegistro = await repository.inserir(atividade, status_atv)
    return { dados: novoRegistro }
}
async function alterar(codReg, atividade, status_atv) {
    const atualizado = await repository.atualizar(codReg, atividade, status_atv)
    if(!atualizado){
        return {
            erro: true,
            status: 404,
            mensagem: 'Registro Diário não Encontrado para ser Alterado.'
        }
    }
    return {
        dados: {
            codReg: Number(codReg),
            atividade,
            status_atv
        }
    }
}
async function excluir(codReg) {
    const excluido = await repository.deletar(codReg)
    if(!codReg){
        return {
            erro: true,
            status:404,
            mensagem: 'Registro Diário não Encontrado para ser Excluído.'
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