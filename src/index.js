const express = require ('express')
const app = express()
const rotas = require('./routes/routes')
const { connectDB } = require('./db/database')

connectDB()

app.use(express.json())
app.use((req, res, next) => {
    console.log(` Davi Server: ${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});
app.use('/', rotas)

app.listen(3000, () => {
    console.log("Servidor rodando!")
})