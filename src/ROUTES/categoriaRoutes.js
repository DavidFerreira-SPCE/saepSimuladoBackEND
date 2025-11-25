const express = require('express')
const router = express.Router();
const { MostrarCategorias, CriarCategoria, ApagarCategoria } = require('../CONTROLLERS/categoriaControlllers.js');
router.get('/', MostrarCategorias)
router.post('/', CriarCategoria)
router.delete('/', ApagarCategoria)

module.exports = router