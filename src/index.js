const express = require("express");
const app = express();
const rotas = require("./routes");
const { connectDB } = require("./db");

app.use(express.json())
connectDB()

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

app.use("/", rotas)

app.listen(3000, () => {
    console.log("Servidor rodando!")
});