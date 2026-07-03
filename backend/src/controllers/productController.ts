import { Request, Response } from 'express'
import { db } from '../database/connection'

export const getProducts = async (req: Request, res: Response) => {
    try {
        const { q } = req.query
        let query = db('produtos')

        if (q) {
            query = query.whereILike('nome', `%${q}%`)
        }

        const produtos = await query
        res.status(200).json(produtos)
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar produtos' })
    }
}

export const getProductById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const produto = await db('produtos').where('id', id).first()

        if (!produto) {
            return res.status(404).json({ error: 'Produto não encontrado' })
        }

        res.status(200).json(produto)
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar produto' })
    }
}

export const createProduct = async (req: Request, res: Response) => {
    try {
        const { nome, descricao, preco, quantidade } = req.body

        const [id] = await db('produtos').insert({
            nome,
            descricao,
            preco,
            quantidade
        })

        res.status(201).json({ id, nome, descricao, preco, quantidade })
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar produto' })
    }
}

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { nome, descricao, preco, quantidade } = req.body

        const produto = await db('produtos').where('id', id).first()
        if (!produto) {
            return res.status(404).json({ error: 'Produto não encontrado' })
        }

        await db('produtos').where('id', id).update({
            nome,
            descricao,
            preco,
            quantidade
        })

        res.status(200).json({ id, nome, descricao, preco, quantidade })
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar produto' })
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const produto = await db('produtos').where('id', id).first()
        if (!produto) {
            return res.status(404).json({ error: 'Produto não encontrado' })
        }

        await db('produtos').where('id', id).delete()

        res.status(200).json({ message: 'Produto deletado com sucesso' })
    } catch (error) {
        res.status(500).json({ error: 'Erro ao deletar produto' })
    }
}