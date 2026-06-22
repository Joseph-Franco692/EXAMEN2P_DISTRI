const logger = require('../utils/logger');

// Capa centralizada para control de errores (Centralized Error Handler)
const errorHandler = (err, req, res, next) => {
    // Logueamos el error con detalle
    logger.error(`Error procesando solicitud ${req.method} ${req.url}: ${err.message}`, { stack: err.stack });

    // Determinar código de estado según el tipo de error
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Error Interno del Servidor';

    res.status(statusCode).json({
        success: false,
        error: message
    });
};

module.exports = errorHandler;
