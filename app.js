// Importar express y el logger
const express = require('express');
const logger = require('./logger');
const morganMiddleware = require("./logger/morganMiddleware");

const userRoutes = require('./routes/user');
const logsRoutes = require('./routes/logs');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(morganMiddleware);

// Ruta modular para /users
app.use('/users', userRoutes);
app.use('/logs', logsRoutes);

// Ruta base
app.get('/', (req, res) => {
    res.send('Bienvenido al sistema de logs!');
    logger.info('Ruta raíz accedida');
});

// Middleware para manejar rutas no encontradas
app.use((req, res, next) => {
    res.status(404).json('Ruta no encontrada');
    logger.warn(`404 - Ruta no encontrada ${req.originalUrl}`)
});

// Middleware para manejar errores no controlados
app.use((err, req, res, next) => {
    logger.error(`Error no controlado: ${err.message}`);
    res.status(500).send('Error interno de servidor');
}); 

// Levantamos el servidor
app.listen(PORT, () => {
    logger.info(`Servidor iniciado en http://localhost:${PORT}`);
});
