require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const logger = require('./src/utils/logger');
const routes = require('./src/routes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Archivos estáticos para el Frontend de prueba
app.use(express.static(path.join(__dirname, 'public')));

// Rutas de la API
app.use('/api', routes);

// Middleware centralizado de errores
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
    logger.info(`Servidor iniciado en http://localhost:${PORT}`);
});
