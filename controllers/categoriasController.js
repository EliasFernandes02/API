import express from "express"
import * as categoriasRepository from "../repositories/categoriasRepository.js"

export const index = async(req,res) => {
    try {
    const [categorias] = await categoriasRepository.index()
    return res.status(200).json(categorias)
    } catch (error) {
        return res.status(500).json({
            message:"Não foi possível listar categorias"
        })
    }
}

export const show = async(req,res) => {
    try {
    const id = req.params.id
    if (id === undefined || id === null) {
        return res.status(404).json({
            message:"Categoria não encontrada"
        })
    } 
    const [categorias] = await categoriasRepository.show(id)
    return res.status(200).json(categorias)
    } catch (error) {
        return res.status(500).json({
            message:"Não foi possível listar categorias"
        })
    }
}

export const create = async(req,res) => {
    try {
    const {nome} = req.body
    const [categorias] = await categoriasRepository.create(nome)
     return res.status(200).json({
        message:"Categoria cadastrada com sucesso"
     })
    } catch (error) {
         return res.status(500).json({
            message:"Não foi possível cadastrar uma  categoria"
        })
    }
}

export const update = async(req,res) => {
    try {
    const id = req.params.id
    const {nome} = req.body
    if (id === undefined || id === null) {
        return res.status(404).json({
            message:"Categoria não encontrada"
        })
    } 
    const [categorias] = await categoriasRepository.update(nome,id)
    return res.status(200).json({
        message:"Categoria atualizada com sucesso"
    })
    } catch (error) {
        return res.status(500).json({
            message:"Não foi possível atualizar a categoria"
        })
    }
}

export const destroy = async(req,res) => {
    try {
    const id = req.params.id
    if (id === undefined || id === null) {
      return  res.status(404).json({
            message:"Categoria não encontrada"
        })
    } 
    const [categorias] = await categoriasRepository.destroy(id)
   return res.status(200).json({
    message:"Categoria removida com sucesso"
   })
    } catch (error) {
       return  res.status(500).json({
            message:"Não foi possível remover a categoria"
        })
    }
}