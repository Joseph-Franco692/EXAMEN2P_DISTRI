const purchaseService = require('../services/purchaseService');
const logger = require('../utils/logger');

const purchaseProduct = async (req, res, next) => {
    try {
        const { productId, quantity } = req.body;
        const user = req.user; // Obtener de authProxy

        if (!productId || !quantity || quantity <= 0) {
            const err = new Error('Se requiere productId y un quantity mayor a 0');
            err.statusCode = 400;
            throw err;
        }

        const result = await purchaseService.executePurchase(user.id, productId, quantity);
        
        logger.info(`Compra exitosa: Usuario ${user.email} compró ${quantity} unidades del producto ID ${productId}. Precio total: ${result.totalPrice}`);

        res.status(200).json({
            success: true,
            message: 'Compra realizada con éxito.',
            data: result
        });
    } catch (error) {
        logger.error(`Error en compra de producto por usuario ${req.user.email}: ${error.message}`);
        next(error);
    }
};

module.exports = {
    purchaseProduct
};
