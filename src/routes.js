const express = require("express");
const {connectDB} = require("./db")
const { middlewareDeAutenticacao } = require("./middlewares");
const { Database } = require("sqlite3");

const router = express.Router()

router.get('/CRUD', middlewareDeAutenticacao, async(req, res) => {
    const database = await connectDB()
    const todos = await database.all("select * from produtos")
    return res.status(200).json({
        tarefas: todos
    })
})
router.post('/CRUD', middlewareDeAutenticacao, async(req, res) => {
    const {nome,descricao,preco} = req.body
    const database = await connectDB()
      const novaTarefa = {
        nome,
        descricao,
        preco
    }

    const todos = await database.run("insert into produtos(nome,preco,descricao) values(?,?,?)",[novaTarefa.nome,novaTarefa.descricao,novaTarefa.preco]);
    return res.status(200).json({
        tarefas: "tarefa criada"
    })
})
router.delete('/CRUD/:id',middlewareDeAutenticacao,async(req,res) =>{
    const {id} = req.params
    const database = await connectDB()

    const todes = database.run("DELETE FROM produtos WHERE id = ?;",[id])
    return res.status(200).json({
        messagem:"Produto deletado"
    })
})
router.put('/CRUD/:id',middlewareDeAutenticacao,async(req,res) =>{
    const {id} = req.params
    const database = await connectDB()
    const {nome,descricao,preco} = req.body
      const novaTarefa = {
        nome,
        descricao,
        preco
    }

    const todes = database.run("UPDATE produtos SET nome = ?, preco = ?, descricao = ? WHERE id = ?;", [novaTarefa.nome,novaTarefa.preco,novaTarefa.descricao,id])
    return res.status(200).json({
        messagem:"Produto editadow"
    })
})


module.exports = router;