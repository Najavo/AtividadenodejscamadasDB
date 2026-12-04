import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query(
        'SELECT * FROM tbInstrutores'
    )
    return linhas
}
async function buscarPorNome(nome_inst) {
    const sql = 'SELECT * FROM tbInstrutores WHERE nome_inst LIKE ?'
    const [linhas] = await conexao.query(sql, [`%${nome_inst}`])
    return linhas
}
async function buscarPorId(codInst) {
    const [linhas] = await conexao.query('select * from tbInstrutores where codInst = ?', [codInst])
    return linhas[0]
}
async function inserir(nome_inst, especialidade, telefone) {
    const sql = 'INSERT into tbInstrutores(nome_inst, especialidade, telefone) VALUES ( ? ,  ? , ? )'
    const [resultado] = await conexao.query(sql, [nome_inst, especialidade, telefone])

    return {
        codInst: resultado.insertId,
        nome_inst,
        especialidade
    }
}
async function atualizar(codInst, nome_inst, especialidade, telefone) {
    const sql = 'UPDATE tbInstrutores SET nome_inst=?, especialidade=?, telefone=? WHERE codInst=?'
    const [resultado] = await conexao.query(sql, [nome_inst, especialidade, telefone, codInst])
    return resultado.affectedRows > 0

}
async function deletar(codInst) {
    const sql = 'delete from tbInstrutores where codInst = ?'
    const [resultado] = await conexao.query(sql, [codInst])
    return resultado.affectedRows > 0
}

export default {
    buscarTodos,
    buscarPorNome,
    buscarPorId,
    inserir,
    atualizar,
    deletar
}