import db from "../db/connection.js"

export const index = async () => {
    return await db.query("SELECT * FROM categorias")
}

export const show = async (id) => {
    return await db.query("SELECT * FROM categorias WHERE id=?",[id])
}

export const create = async (nome) => {
    return await db.query("INSERT INTO categorias(nome)VALUES(?)",[nome])
}

export const update = async (nome,id) => { 
    return await db.query("UPDATE categorias SET nome = ? WHERE id = ?",[nome,id])
}

export const destroy = async (id) => {
    return await db.query("DELETE FROM CATEGORIAS WHERE id = ?",[id])
}