const express = require('express');
const app = express();
const carritorutas = require('./router/carrito');

app.use(express.json());
app.use('/carrito', carritorutas);

const PORT = 10000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
