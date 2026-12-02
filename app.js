import express from "express"
import db from "./db/connection.js"
import categoriasRotas from "./rotas/categoriasRotas.js"
const app = express()
const PORT = 3000

app.use(express.json())
app.use("/",categoriasRotas)

app.listen(PORT,() => {
    console.log(`API Está rodando na porta ${PORT}`);
    
})