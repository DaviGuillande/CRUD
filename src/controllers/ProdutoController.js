const { Produto } = require("../models/Produto");

class ProdutoController {
    async pegarTodos(req, res) {
        try {
            const produtos = await new Produto().pegarTodos();
            console.log(produtos)
            return res.status(200).json({ mensagem: "Lista de Produtos", produtos });
        } catch (erro) {
            console.error("Erro ao listar:", erro.message);
            return res.status(500).json({ mensagem: "Desculpe, o nosso sistema está instável no momento." });
        }
    }

    async criarProduto(req, res) {
        try {
            const produtoCriado = await new Produto().criarProduto(req.body);
            return res.status(201).json({ mensagem: "Produto adicionado!", novoProduto: produtoCriado });
        } catch (erro) {
            console.error("Erro ao criar:", erro.message);
            const status = erro.message === "Falta de informações!" ? 400 : 500;
            return res.status(status).json({ mensagem: erro.message });
        }
    }

    async removerProduto(req, res) {
        try {
            const resultado = await new Produto().removerProduto(req.params.id);
            return res.status(200).json(resultado);
        } catch (erro) {
            console.error("Erro ao remover:", erro.message);
            return res.status(500).json({ mensagem: "Erro ao remover produto." });
        }
    }

    async atualizarProduto(req, res) {
        try {
            const produtoModificado = await new Produto().atualizarProduto(req.params.id, req.body);
            return res.status(200).json({ mensagem: "Produto modificado!", produto: produtoModificado });
        } catch (erro) {
            console.error("Erro ao atualizar:", erro.message);
            const status = (erro.message === "ID não encontrado" || erro.message === "Falta de informações!") ? 400 : 500;
            return res.status(status).json({ mensagem: erro.message });
        }
    }
}

module.exports = {
    ProdutoController
};