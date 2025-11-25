const express = require('express')
const router = express.Router();
const { ViewProduto, CreateProduto, DeleteProduto } = require('../CONTROLLERS/produtosControllers.js')

router.get('/', ViewProduto)
router.post('/', CreateProduto)
router.delete('/', DeleteProduto)
module.exports = router