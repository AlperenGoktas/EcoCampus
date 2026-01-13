const pool = require('../config/db'); // Veritabanı bağlantın

// 1. Tüm Ürünleri Getir (GET)
exports.getAllProducts = async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT p.*, c.name as category_name 
            FROM products p 
            LEFT JOIN categories c ON p.category_id = c.id 
            ORDER BY p.created_at DESC
        `);
        res.json(result.rows);
    } catch (err) {
        console.error("Ürün getirme hatası:", err.message);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};

// 2. Yeni Ürün Ekle (POST)
exports.createProduct = async (req, res) => {
    try {
        const { title, price, description, category_id } = req.body;
        // Auth middleware'den gelen user id'yi kullanıyoruz
        const user_id = req.user.id; 

        const result = await pool.query(
            'INSERT INTO products (title, price, description, category_id, user_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [title, price, description, category_id, user_id]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error("Ürün ekleme hatası:", err.message);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};

// 3. Ürün Sil (DELETE) - WEB PANELİ İÇİN KRİTİK
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Önce ürünü silmeyi dene
        const result = await pool.query('DELETE FROM products WHERE id = $1', [id]);
        
        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Silinecek ürün bulunamadı" });
        }
        
        res.json({ message: "Ürün başarıyla silindi", deletedId: id });
    } catch (err) {
        console.error("Ürün silme hatası:", err.message);
        res.status(500).json({ error: "Sunucu hatası" });
    }
};