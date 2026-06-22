const productService = require('../services/productService');
const logger = require('../utils/logger');

const listProducts = async (req, res, next) => {
    try {
        const { search } = req.query;
        let products;
        
        if (search) {
            products = await productService.searchProductsByName(search);
            logger.info(`Búsqueda de productos: "${search}" por usuario ${req.user.email}`);
        } else {
            products = await productService.getAllProducts();
            logger.info(`Lista de productos consultada por usuario ${req.user.email}`);
        }

        res.status(200).json({ success: true, data: products });
    } catch (error) {
        next(error);
    }
};

const getProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        
        if (!product) {
            const err = new Error('Producto no encontrado');
            err.statusCode = 404;
            throw err;
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        next(error);
    }
};

const createProduct = async (req, res, next) => {
    try {
        const newProduct = await productService.createProduct(req.body);
        logger.info(`Producto creado: ${newProduct.product_name} (ID: ${newProduct.product_id}) por ${req.user.email}`);
        res.status(201).json({ success: true, data: newProduct });
    } catch (error) {
        next(error);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        
        if (!product) {
            const err = new Error('Producto no encontrado para actualizar');
            err.statusCode = 404;
            throw err;
        }

        const updatedProduct = await productService.updateProduct(id, req.body);
        logger.info(`Producto actualizado: ${updatedProduct.product_name} (ID: ${id}) por ${req.user.email}`);
        res.status(200).json({ success: true, data: updatedProduct });
    } catch (error) {
        next(error);
    }
};

const deactivateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        const product = await productService.getProductById(id);
        
        if (!product) {
            const err = new Error('Producto no encontrado para desactivar');
            err.statusCode = 404;
            throw err;
        }

        const deactivatedProduct = await productService.deactivateProduct(id);
        logger.info(`Producto desactivado: ${deactivatedProduct.product_name} (ID: ${id}) por ${req.user.email}`);
        res.status(200).json({ success: true, data: deactivatedProduct, message: 'Producto desactivado exitosamente' });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    listProducts,
    getProduct,
    createProduct,
    updateProduct,
    deactivateProduct
};
