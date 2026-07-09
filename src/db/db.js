const sqllite3 = require("sqlite3")
const {open} = require("sqlite")
async function connectDB(){
    const db = await open({
        filename: "./src/data/databaseCRUD.db",
        driver: sqllite3.Database
    })
    return db;
}
module.exports={
    connectDB
}