// Importamos express y creamos una instancia de la aplicación
const express = require('express');
// Importamos el middleware de morgan configurado con Winston
const morganMiddleware = require('../logger/morganMiddleware');

// Creamos la aplicación Express
const app = express();

// Usamos el middleware de morgan para registrar las solicitudes HTTP
app.use(morganMiddleware);

// Definimos una ruta de ejemplo
app.get('/', (req, res) => {
    res.send('Prueba http logs!');
});

// Iniciamos el servidor en el puerto 5000
app.listen(5000, () => {
    console.log('Servidor escuchando en http://localhost:5000');
});
