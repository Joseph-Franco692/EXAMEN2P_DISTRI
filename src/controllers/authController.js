const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const logger = require('../utils/logger');
const { revokeToken } = require('../middlewares/authProxy');

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const googleLogin = async (req, res, next) => {
    try {
        const { credential } = req.body;

        if (!credential) {
            const err = new Error('No se recibió el token de Google');
            err.statusCode = 400;
            throw err;
        }

        // Verificar el token con Google
        const ticket = await client.verifyIdToken({
            idToken: credential,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        
        // Generar JWT de nuestra aplicación
        const userPayload = {
            id: payload.sub,
            email: payload.email,
            name: payload.name,
            role: 'user' // rol por defecto
        };

        const token = jwt.sign(userPayload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN || '1h',
        });

        logger.info(`Inicio de sesión exitoso con Google: ${payload.email}`);

        res.status(200).json({
            success: true,
            token,
            user: userPayload
        });
    } catch (error) {
        logger.error(`Error en inicio de sesión con Google: ${error.message}`);
        next(error);
    }
};

const logout = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            revokeToken(token); // Invalidar token del lado del servidor
            logger.info(`Cierre de sesión. Token revocado para usuario: ${req.user ? req.user.email : 'desconocido'}`);
        }

        res.status(200).json({ success: true, message: 'Sesión cerrada exitosamente.' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    googleLogin,
    logout
};
