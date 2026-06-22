const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, colorize } = format;

// Formato personalizado que censura tokens o contraseñas
const logFormat = printf(({ level, message, timestamp, ...metadata }) => {
    // Si hay un objeto en el log, lo censuramos antes de mostrarlo
    let metaString = '';
    if (Object.keys(metadata).length > 0) {
        const safeMeta = { ...metadata };
        if (safeMeta.token) safeMeta.token = '[REDACTED]';
        if (safeMeta.password) safeMeta.password = '[REDACTED]';
        if (safeMeta.jwt) safeMeta.jwt = '[REDACTED]';
        metaString = ` | ${JSON.stringify(safeMeta)}`;
    }
    
    // El timestamp generado por winston.format.timestamp() es en UTC (ISO 8601) por defecto
    return `[${timestamp}] ${level}: ${message}${metaString}`;
});

const logger = createLogger({
    level: 'info',
    format: combine(
        timestamp({ format: () => new Date().toISOString() }),
        logFormat
    ),
    transports: [
        new transports.Console({
            format: combine(
                colorize(),
                timestamp({ format: () => new Date().toISOString() }),
                logFormat
            )
        }),
        new transports.File({ filename: 'logs/error.log', level: 'error' }),
        new transports.File({ filename: 'logs/combined.log' })
    ],
});

module.exports = logger;
