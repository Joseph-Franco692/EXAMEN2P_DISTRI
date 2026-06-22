const express = require('express');
const { body, validationResult } = require('express-validator');
const { authProxy } = require('../middlewares/authProxy');

// Controllers
const authController = require('../controllers/authController');
const productController = require('../controllers/productController');
const purchaseController = require('../controllers/purchaseController');

const router = express.Router();

// Middleware para validación de campos
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const err = new Error('Error de validación en los datos enviados');
        err.statusCode = 400;
        err.details = errors.array();
        return next(err);
    }
    next();
};

// ========================
// Rutas Públicas (Auth)
// ========================
router.post('/auth/google', authController.googleLogin);

// ========================
// Rutas Protegidas (Requieren JWT)
// ========================
router.use(authProxy); // El Proxy aplica a todas las rutas debajo de esta línea

router.post('/auth/logout', authController.logout);

// CRUD Productos
router.get('/products', productController.listProducts);
router.get('/products/:id', productController.getProduct);

router.post(
    '/products',
    [
        body('product_name').notEmpty().withMessage('El nombre es requerido'),
        body('unit_price').isNumeric().withMessage('El precio debe ser número'),
        validate
    ],
    productController.createProduct
);

router.put(
    '/products/:id',
    [
        body('product_name').optional().notEmpty().withMessage('El nombre es requerido'),
        body('unit_price').optional().isNumeric().withMessage('El precio debe ser número'),
        body('units_in_stock').optional().isInt({ min: 0 }).withMessage('El stock debe ser un número entero igual o mayor a 0'),
        validate
    ],
    productController.updateProduct
);
router.delete('/products/:id', productController.deactivateProduct); // Logical delete (desactivar)

// Simulación de Compra
router.post(
    '/purchase',
    [
        body('productId').isInt().withMessage('ID de producto inválido'),
        body('quantity').isInt({ min: 1 }).withMessage('La cantidad debe ser mayor a 0'),
        validate
    ],
    purchaseController.purchaseProduct
);

module.exports = router;
