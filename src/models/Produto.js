const { connectDB } = require("../db/database"); // CORRIGIDO: ../
const { connect } = require("../routes/routes");

class Produto {
    async pegarTodos() {
        const bancoDeDados = await connectDB();
        return await bancoDeDados.all("SELECT * FROM produtos");
    }

    async criarProduto(dados) {
        const { nome, preco, categoria, estoque } = dados;

        const bancoDeDados = await connectDB();
        const novoProduto = await bancoDeDados.run(
            "INSERT INTO produtos (nome, preco, categoria, estoque) VALUES (?, ?, ?, ?)", 
            [nome, preco, categoria, estoque]
        );
        
        return await bancoDeDados.get(
            "SELECT * FROM produtos WHERE id = ?",
            [novoProduto.lastID]
        );
    }

    async removerProduto(id) {
        const bancoDeDados = await connectDB();
        const produto = await bancoDeDados.get("SELECT * FROM produtos WHERE id = ?", [id]);
        if (!produto) {
            throw new Error("ID não encontrado");
        }

        await bancoDeDados.run("DELETE FROM produtos WHERE id = ?", [id]);
        return { mensagem: "Produto removido!" };
    }

    async atualizarProduto(id, dados) {
        const bancoDeDados = await connectDB();
        const { nome, preco, categoria, estoque } = dados;
        if (!nome || !preco || !categoria || !estoque) {
            throw new Error("Falta de informações!");
        }

        const produto = await bancoDeDados.get("SELECT * FROM produtos WHERE id = ?", [id]);
        if (!produto) {
            throw new Error("ID não encontrado");
        }

        await bancoDeDados.run(
            "UPDATE produtos SET nome = ?, preco = ?, categoria = ?, estoque = ? WHERE id = ?", 
            [nome, preco, categoria, estoque, id]
        );
        
        return await bancoDeDados.get("SELECT * FROM produtos WHERE id = ?", [id]);
    }
}

module.exports = {
    Produto
};