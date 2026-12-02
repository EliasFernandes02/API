import mysql2 from "mysql2/promise"

const db = await mysql2.createPool({
    host: "localhost",
    database:"eletrostore",
    user:"root",
    password:"1234"
})

export default db