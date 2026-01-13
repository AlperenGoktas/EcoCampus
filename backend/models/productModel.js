const db = require('../config/db');

const Product = {
  // Tüm ürünleri kategorisiyle birlikte getir (Vitrin için)
  getAll: async () => {
    const query = `
      SELECT p.*, c.name as category_name 
      FROM products p 
      LEFT JOIN categories c ON p.category_id = c.id 
      ORDER BY p.created_at DESC`;
    const { rows } = await db.query(query);
    return rows;
  },

  // Yeni ilan oluşturma
  create: async (productData) => {
    const { title, price, description, image_url, user_id, category_id } = productData;
    const query = `
      INSERT INTO products (title, price, description, image_url, user_id, category_id) 
      VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`;
    const values = [title, price, description, image_url, user_id, category_id];
    const { rows } = await db.query(query, values);
    return rows[0];
  },

  // Ürün silme (Dashboard için)
  delete: async (id) => {
    const query = 'DELETE FROM products WHERE id = $1';
    await db.query(query, [id]);
    return { message: "Ürün silindi" };
  }
};

module.exports = Product;