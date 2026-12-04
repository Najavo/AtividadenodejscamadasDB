import { Router } from "express";
import controller from '../controllers/registrosController.js'

const router = Router()


//Rota Dinâmica:
//Registro Diário
router.get('/', controller.listar)
router.get('/:codReg', controller.listarPorId)
router.post('/', controller.cadastrar)
router.put('/:codReg', controller.alterar)
router.delete('/:codReg', controller.excluir)


export default router