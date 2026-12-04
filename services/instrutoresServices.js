import repository from '../repository/instrutoresRepository.js'

async function listar(nome_inst) {
    if (nome_inst) {
        const linhas = await repository.buscarPorNome(nome_inst)
        if (linhas.length === 0) {
            return {
                erro: true,
                status: 404,
                mensagem: 'Nenhum Instrutor foi Encontrado'
            }
        }
        return { dados: linhas }
    }
    const linhas = await repository.buscarTodos()
    return { dados: linhas }
}
async function listarPorId(codInst) {
    const registro = await repository.buscarPorId(codInst)
    if (!registro) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não Encontrado.'
        }
    }
    return { dados: registro }
}
async function cadastrar(nome_inst, especialidade, telefone) {
    if (!nome_inst) {
        return {
            erro: true,
            status: 404,
            mensagem: 'Erro ao Cadastrar o Instrutor.'
        }
    }
    const novoRegistro = await repository.inserir(nome_inst, especialidade, telefone)
    return { dados: novoRegistro }
}
async function alterar(codInst, nome_inst, especialidade, telefone) {
    const atualizado = await repository.atualizar(codInst, nome_inst, especialidade, telefone)
    if(!atualizado){
        return {
            erro: true,
            status: 404,
            mensagem: 'Instrutor não Encontrado para ser Alterado.'
        }
    }
    return {
        dados: {
            codInst: Number(codInst),
            nome_inst,
            especialidade,
            telefone
        }
    }
}
async function excluir(codInst) {
    const excluido = await repository.deletar(codInst)
    if(!codInst){
        return {
            erro: true,
            status:404,
            mensagem: 'Instrutor não Encontrado para ser Excluído.'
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