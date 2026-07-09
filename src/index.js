const express = require("express");
const app = express();
const productController = require('./Controller/product_controller');
const { connectDB } = require("src/db/db.js");

app.use(express.json())
connectDB()

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

app.use("/", routes)

app.listen(3000, () => {
    console.log("Servidor rodando!")
});