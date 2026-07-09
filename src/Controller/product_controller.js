const { Produto } = require('../Model/project')


class ProdutoController{
    async Pegartodos(req,res){
        try {
            return res.status(200).json({mensagem: Produto.Mostrartodos()})
        } 
        catch (error) {
            return res.status(400).json({mensagem:"vc nao tem produtos"})
        }
    }
    async CriarProduto(req,res){
        try {
            return res.status(200).json({mensagem: Produto.CriarProduto(req.body)})
        } 
        catch (error) {
            return res.status(400).json({mensagem: "produto nao foi criado"})
        }
    }

}


module.exports = {
    ProdutoController
}