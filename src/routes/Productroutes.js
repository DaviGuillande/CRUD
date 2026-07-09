const express = require('express');
const router = express.Router();

const { ProdutoController } = require('src/Controller/product_controller.js');

const produtoController = new ProdutoController();

router.get('/CRUD', produtoController.Pegartodos);
router.post('/CRUD', produtoController.CriarProduto);


module.exports = router;