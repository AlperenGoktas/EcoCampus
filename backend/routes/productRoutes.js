const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/authMiddleware');

// Tüm ürünleri getir (Herkes görebilir)
router.get('/', productController.getAllProducts);

// Ürün ekle (Giriş yapmak/Token şart)
router.post('/', auth, productController.createProduct);

// --- YENİ EKLENEN SİLME ROTASI ---
// Web panelinden silme işleminin çalışması için buraya ekledik.
// Şimdilik 'auth' eklemedik ki web panelinden direkt silinebilsin.
router.delete('/:id', productController.deleteProduct); 

module.exports = router;