const db = require('../db');
const logger = require('../utils/logger');

// La compra deberá validar el producto, la cantidad disponible y actualizar el stock.
const executePurchase = async (userId, productId, quantity) => {
    const pool = db.getPool();
    const client = await pool.connect();

    try {
        await client.query('BEGIN'); // Iniciar Transacción

        // Validar que el producto exista y bloquear la fila para evitar race conditions
        const prodQuery = 'SELECT * FROM products WHERE product_id = $1 FOR UPDATE';
        const prodResult = await client.query(prodQuery, [productId]);
        
        if (prodResult.rows.length === 0) {
            const err = new Error('Producto no encontrado durante la compra');
            err.statusCode = 404;
            throw err;
        }

        const product = prodResult.rows[0];

        // Validar si está discontinuado
        if (product.discontinued === 1) {
            const err = new Error('El producto seleccionado está discontinuado y no se puede comprar');
            err.statusCode = 400;
            throw err;
        }

        // Validar stock disponible
        if (product.units_in_stock < quantity) {
            const err = new Error(`Stock insuficiente. Solo hay ${product.units_in_stock} unidades disponibles.`);
            err.statusCode = 400;
            throw err;
        }

        // Actualizar stock
        const updateQuery = `
            UPDATE products 
            SET units_in_stock = units_in_stock - $1 
            WHERE product_id = $2 
            RETURNING *;
        `;
        const updateResult = await client.query(updateQuery, [quantity, productId]);
        const updatedProduct = updateResult.rows[0];

        // Simular registro en tabla orders/order_details (simplificado)
        // Para Northwind real habría que insertar en 'orders' y 'order_details'
        // pero el requerimiento pide: "simular compra... actualizar el stock".
        
        await client.query('COMMIT'); // Confirmar Transacción
        
        return {
            productId: updatedProduct.product_id,
            productName: updatedProduct.product_name,
            quantityPurchased: quantity,
            remainingStock: updatedProduct.units_in_stock,
            totalPrice: quantity * updatedProduct.unit_price
        };

    } catch (error) {
        await client.query('ROLLBACK'); // Revertir en caso de error
        throw error;
    } finally {
        client.release();
    }
};

module.exports = {
    executePurchase
};
