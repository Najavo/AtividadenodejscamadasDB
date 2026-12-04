import conexao from '../config/db.js'

async function buscarTodos() {
    const [linhas] = await conexao.query(
        'SELECT * FROM tbEquipamentos'
    )
    return linhas
}
async function buscarPorNome(nome_equip) {
    const sql = 'SELECT * FROM tbEquipamentos WHERE nome_equip LIKE ?'
    const [linhas] = await conexao.query(sql, [`%${nome_equip}`])
    return linhas
}
async function buscarPorId(codEquip) {
    const [linhas] = await conexao.query('select * from tbEquipamentos where codEquip = ?', [codEquip])
    return linhas[0]
}
async function inserir(nome_equip, quantidade, status_equip) {
    const sql = 'INSERT into tbEquipamentos(nome_equip, quantidade, status_equip) VALUES ( ? ,  ? , ? )'
    const [resultado] = await conexao.query(sql, [nome_equip, quantidade, status_equip])

    return {
        codEquip: resultado.insertId,
        nome_equip,
        quantidade
    }
}
async function atualizar(codEquip, nome_equip, quantidade, status_equip) {
    const sql = 'UPDATE tbEquipamentos SET nome_equip=?, quantidade=?, status_equip=? WHERE codEquip=?'
    const [resultado] = await conexao.query(sql, [nome_equip, quantidade, status_equip, codEquip])
    return resultado.affectedRows > 0

}
async function deletar(codEquip) {
    const sql = 'delete from tbEquipamentos where codEquip = ?'
    const [resultado] = await conexao.query(sql, [codEquip])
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