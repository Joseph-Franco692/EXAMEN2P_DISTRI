const db = require('../db');

// Principio SRP: La lógica de manipulación de datos está separada de los controladores HTTP.

const getAllProducts = async () => {
    const query = 'SELECT * FROM products WHERE discontinued = 0 ORDER BY product_id ASC';
    const result = await db.query(query);
    return result.rows;
};

const getProductById = async (id) => {
    const query = 'SELECT * FROM products WHERE product_id = $1';
    const result = await db.query(query, [id]);
    return result.rows[0];
};

const searchProductsByName = async (name) => {
    const query = 'SELECT * FROM products WHERE discontinued = 0 AND product_name ILIKE $1 ORDER BY product_id ASC';
    const result = await db.query(query, [`%${name}%`]);
    return result.rows;
};

const createProduct = async (productData) => {
    const { product_name, supplier_id, category_id, quantity_per_unit, unit_price, units_in_stock, units_on_order, reorder_level, discontinued } = productData;
    const query = `
        INSERT INTO products (product_name, supplier_id, category_id, quantity_per_unit, unit_price, units_in_stock, units_on_order, reorder_level, discontinued)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *;
    `;
    const values = [product_name, supplier_id || null, category_id || null, quantity_per_unit || null, unit_price || 0, units_in_stock || 0, units_on_order || 0, reorder_level || 0, discontinued || 0];
    const result = await db.query(query, values);
    return result.rows[0];
};

const updateProduct = async (id, productData) => {
    const { product_name, unit_price, units_in_stock } = productData;
    const query = `
        UPDATE products 
        SET product_name = COALESCE($1, product_name),
            unit_price = COALESCE($2, unit_price),
            units_in_stock = COALESCE($3, units_in_stock)
        WHERE product_id = $4
        RETURNING *;
    `;
    const result = await db.query(query, [product_name, unit_price, units_in_stock, id]);
    return result.rows[0];
};

const deactivateProduct = async (id) => {
    const query = `
        UPDATE products 
        SET discontinued = 1
        WHERE product_id = $1
        RETURNING *;
    `;
    const result = await db.query(query, [id]);
    return result.rows[0];
};

module.exports = {
    getAllProducts,
    getProductById,
    searchProductsByName,
    createProduct,
    updateProduct,
    deactivateProduct
};
