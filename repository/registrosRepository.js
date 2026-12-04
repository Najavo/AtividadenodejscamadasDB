import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query(
        'SELECT * FROM tbregistrosdiarios'
    )
    return linhas
}
async function buscarPorNome(atividade) {
    const sql = 'SELECT * FROM tbRegistrosDiarios WHERE atividade LIKE ?'
    const [linhas] = await conexao.query(sql, [`%${atividade}`])
    return linhas
}
async function buscarPorId(codReg) {
    const [linhas] = await conexao.query('select * from tbregistrosdiarios where codReg = ?', [codReg])
    return linhas[0]
}
async function inserir(atividade, status_atv) {
    const sql = 'INSERT into tbRegistrosDiarios(atividade, status_atv) VALUES ( ? ,  ? )'
    const [resultado] = await conexao.query(sql, [atividade, status_atv])

    return {
        codReg: resultado.insertId,
        atividade,
        status_atv
    }
}
async function atualizar(codReg, atividade, status_atv) {
    const sql = 'UPDATE tbRegistrosDiarios SET atividade=?, status_atv=? WHERE codReg=?'
    const [resultado] = await conexao.query(sql, [atividade, status_atv, codReg])
    return resultado.affectedRows > 0

}
async function deletar(codReg) {
    const sql = 'delete from tbRegistrosDiarios where codReg = ?'
    const [resultado] = await conexao.query(sql, [codReg])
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