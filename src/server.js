const express = require('express')
const app = express()
const categoriaRoutes = require('./ROUTES/categoriaRoutes.js')
const produtosRoutes = require('./ROUTES/produtosRoutes.js')

app.use(express.json());
app.use('/categorias', categoriaRoutes);
app.use('/produtos', produtosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

module.exports = app;