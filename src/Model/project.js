const {connectDB} = require("src/db/db.js")

class Produto{
    async Mostrartodos(){
        const database = await connectDB()
        return database.all("select * from produstos")
    }
    async CriarProdutos(dados){
        const{nome,preco,descricao} = dados
        const database = await connectDB()
        const meu_produto = database.run(
            "insert into produtos(nome,preco,descricao) values(?,?,?)",
            [nome,preco,descricao]
        );
        return database.all("select * from where nome = ?",[nome]);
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
    async updateprodutos(id,dados){
        const database = await connectDB()
        const {nome,preco,descricao} = dados
        const produtoatualizado = database.run(
            "update produtos set nome =?,preco=?,descricao=? where id =?",[nome,preco,descricao,id]
        )
    }
}

module.exports = {
    Produto
}