const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');

// En una implementación real más compleja se puede usar Redis o base de datos.
// Para propósitos de este examen, un set en memoria basta para revocar tokens.
const blacklistedTokens = new Set();

// Patrón Proxy: Este middleware actúa como un proxy protector antes de permitir
// el acceso a las rutas (controladores), comprobando que el usuario tenga un token válido.
const authProxy = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        logger.warn(`Intento de acceso no autorizado a ${req.originalUrl} - Sin Token`);
        return res.status(401).json({ success: false, message: 'Acceso denegado. Token no proporcionado.' });
    }

    const token = authHeader.split(' ')[1];

    if (blacklistedTokens.has(token)) {
        logger.warn(`Intento de acceso con token revocado a ${req.originalUrl}`);
        return res.status(401).json({ success: false, message: 'Acceso denegado. Token revocado.' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Adjuntamos info del usuario a la request
        next(); // El proxy permite el paso
    } catch (error) {
        let errorMsg = 'Token inválido.';
        if (error.name === 'TokenExpiredError') {
            errorMsg = 'Token expirado.';
        }
        logger.warn(`Fallo de autenticación en ${req.originalUrl} - ${errorMsg}`);
        return res.status(401).json({ success: false, message: `Acceso denegado. ${errorMsg}` });
    }
};

const revokeToken = (token) => {
    blacklistedTokens.add(token);
};

module.exports = { authProxy, revokeToken };
