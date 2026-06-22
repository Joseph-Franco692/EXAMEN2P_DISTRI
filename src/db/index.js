const { Pool } = require('pg');
require('dotenv').config();
const logger = require('../utils/logger');

// Patrón Adapter: Encapsulamos la lógica de conexión a la base de datos
// Si en el futuro cambiamos a otra BD (MySQL, MongoDB), solo modificamos este adaptador.

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

pool.on('connect', () => {
    // logger.info('Base de datos conectada correctamente (Pool).');
});

pool.on('error', (err) => {
    logger.error('Error inesperado en el cliente de base de datos', err);
    process.exit(-1);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    getPool: () => pool
};
