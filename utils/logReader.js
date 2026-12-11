const fs = require('fs');
const path = require('path');

// Funcion para leer y resumir logs
const leerLogs = () => {
    const logPath = path.join(__dirname, '..', 'logs', 'application-2026-12-05.log');

    // Verficar si existe el archivo
    if(!fs.existsSync(logPath)) {
        console.log('No se encontro el archivo de logs');
        return;
    }

    // Leer el contenidodel archivo de logs
    const contenido = fs.readFileSync(logPath, 'utf-8');
    const lineas = contenido.trim().split('\n');

    // Resumir por tipo de log
    const resumen = lineas.reduce((acc, linea) => {
        const match = linea.match(/\[(.*?)\]/);

        if(match) {
            const level = match[1];
            acc[level] = (acc[level] || 0) + 1;
        }

        return acc;
    }, {});

    // Mostrar el resumen con tablla
    console.log('Resume de logs');
    console.table(resumen);

}

leerLogs();
