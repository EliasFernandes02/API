import express from "express"
import * as categoriasController from "../controllers/categoriasController.js"

const router = express.Router()

router.get("/categorias", categoriasController.index)
router.get("/categorias/:id", categoriasController.show)
router.post("/categorias", categoriasController.create)
router.put("/categorias/:id", categoriasController.update)
router.delete("/categorias/:id", categoriasController.destroy)

export default router