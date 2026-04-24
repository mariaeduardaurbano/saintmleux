const express = require("express");

const router = express.Router();

const { 
    novoLook,
    listarLooks,
    buscarLook,
    apagarLook,
    atualizarlooks
} = require("../controllers/looks.controller");

router.post("/cadastrar", novoLook);
router.get("/listar", listarLooks);
router.get("/buscar/:id", buscarLook);
router.delete("/excluir/:id", apagarLook);
router.put("/atualizar/:id", atualizarlooks);

module.exports = router;