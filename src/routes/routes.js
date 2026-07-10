const express = require('express');
const router = express.Router();

const { ProdutoController } = require('../controllers/ProdutoController');

const produtoController = new ProdutoController();

router.get('/Crud', produtoController.pegarTodos);
router.post('/Crud', produtoController.criarProduto);
router.delete('/Crud/:id', produtoController.removerProduto);
router.put('/Crud/:id', produtoController.atualizarProduto);

module.exports = router;