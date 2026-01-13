const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Konfigürasyon
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Rotaları Bağla
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/products', require('./routes/productRoutes'));

// Ana sayfa testi
app.get('/', (req, res) => res.send('EcoCampus API Çalışıyor'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda aktif.`);
});