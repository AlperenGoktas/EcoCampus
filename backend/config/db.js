const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Bağlantı başarılı mı diye kontrol edelim
pool.connect((err, client, release) => {
  if (err) {
    return console.error('HATA: Veritabanına bağlanılamadı!', err.stack);
  }
  console.log('PostgreSQL veritabanına başarıyla bağlandı!');
  release();
});

module.exports = pool;