const db = require('../config/db');

const Product = {
    // Tüm ilanları kategorileriyle birlikte getirir
    getAll: async () => {
        const result = await db.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            ORDER BY p.created_at DESC
        `);
        return result.rows;
    },

    // İlan siler
    delete: async (id) => {
        await db.query('DELETE FROM products WHERE id = $1', [id]);
        return true;
    }
};

module.exports = Product;