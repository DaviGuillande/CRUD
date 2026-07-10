const sqlite3 = require('sqlite3')
const { open } = require("sqlite")

async function connectDB() {
    const bancoDeDados = await open({
        filename: "./src/data/banco.db",
        driver: sqlite3.Database
    })

    return bancoDeDados
}

module.exports = {
    connectDB
}