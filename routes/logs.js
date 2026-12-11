const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const logDirectory = path.join(__dirname, '..', 'logs');

// Resume las entradas del archivo de log más reciente.
router.get('/resumen', (req, res) => {
    try {
        const archivos = fs.readdirSync(logDirectory)
            .filter((archivo) => archivo.endsWith('.log'))
            .map((archivo) => ({
                nombre: archivo,
                modificado: fs.statSync(path.join(logDirectory, archivo)).mtimeMs
            }))
            .sort((a, b) => b.modificado - a.modificado);

        if (archivos.length === 0) {
            return res.status(404).json({ error: 'No se encontraron archivos de log' });
        }

        const contenido = fs.readFileSync(
            path.join(logDirectory, archivos[0].nombre),
            'utf8'
        );
        const resumen = {};

        contenido.split('\n').forEach((linea) => {
            const coincidencia = linea.match(/\[([A-Za-z]+)\]/);
            if (coincidencia) {
                const nivel = coincidencia[1].toUpperCase();
                resumen[nivel] = (resumen[nivel] || 0) + 1;
            }
        });

        return res.json(resumen);
    } catch (error) {
        return res.status(500).json({ error: 'No se pudieron leer los archivos de log' });
    }
});

module.exports = router;
