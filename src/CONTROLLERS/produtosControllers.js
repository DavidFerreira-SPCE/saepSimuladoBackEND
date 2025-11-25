const pool = require('../CONFIG/db.js');

const ViewProduto = async (_, res) => {
    try {
        const category = await pool.query('SELECT * FROM produtos')
        res.status(200).json(category.rows)
    } catch (err) {
        console.error('Falha em exibir as categorias',err)
        res.status(500).json({ error: 'Não foi possivel visualizar os dados' })
    }
}

const CreateProduto = async (req, res) => {
    const {nomeproduto, marcaproduto} = req.body;
    try {
        const registrar = await pool.query('INSERT INTO produtos(nomeproduto,marcaproduto) VALUES ($1,$2) RETURNING *',
            [nomeproduto, marcaproduto])

            if (!nomeproduto || !marcaproduto) {
         return res.status(400).json({ message: 'Por favor, preencha todos os campos.' });
    }
         res.status(200).json(registrar.rows)
    } catch (err) {
        console.error('Falha ao criar',err)
        res.status(500).json({ error: 'Problema na criação do produto' })
    }
}

const DeleteProduto = async (req,res) => {
    const { id } = req.body
    try {
         const refresh = await pool.query('DELETE * FROM produtos WHERE id = $1 RETURNING *', [id])
        res.status(200).json(refresh.rows)
    } catch(err) {
        console.error('Falha em apagar',err)
        res.status(500).json({ error: 'Não foi possivel excluir o produto' })
    }
}

module.exports = {ViewProduto,CreateProduto,DeleteProduto}