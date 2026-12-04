import { Router } from "express";
import controller from '../controllers/equipamentosController.js'

const router = Router()


//Rota Dinâmica:
//Equipamentos
router.get('/', controller.listar)
router.get('/:codEquip', controller.listarPorId)
router.post('/', controller.cadastrar)
router.put('/:codEquip', controller.alterar)
router.delete('/:codEquip', controller.excluir)


export default router