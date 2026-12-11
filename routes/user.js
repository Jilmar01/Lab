// Importar express y el logger
const express = require('express');
const router = express.Router();
const logger = require('../logger');

// Ruta para listar usuarios
router.get('/', (req, res) => {
    res.json([{ id: 1, nombre: 'Jilmar' }, { id: 2, nombre: 'Gonzalez' }]);
    logger.info('Se ha listado los usuarios correctamente');
});

// Obtener un usuario específico por su ID
router.get('/:id', (req, res, next) => {
    const userId = req.params.id;

    logger.debug(`Solicitando usuario con ID: ${userId}`);

    // Validación: si el ID no es un número
    if (isNaN(userId)) {
        logger.warn(`El ID proporcionado no es un número: ${userId}`);
        return res.status(400).send('El ID proporcionado no es un número');
    }

    // Simular un error si el ID es 99
    if (userId === '99') {
        const error = new Error('Usuario prohibido');
        logger.error(error.message);
        return next(error);
    }

    // Respuesta exitosa
    logger.info(`Se ha obtenido el usuario con ID: ${userId}`);

    return res.json({
        id: userId,
        nombre: 'Ivan'
    });
});

module.exports = router;



