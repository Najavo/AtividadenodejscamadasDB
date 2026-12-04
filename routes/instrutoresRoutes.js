import { Router } from "express";
import controller from '../controllers/instrutoresController.js'

const router = Router()


//Rota Dinâmica:
//Instrutores
router.get('/', controller.listar)
router.get('/:codInst', controller.listarPorId)
router.post('/', controller.cadastrar)
router.put('/:codInst', controller.alterar)
router.delete('/:codInst', controller.excluir)


export default router