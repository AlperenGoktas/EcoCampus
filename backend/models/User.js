const db = require('../config/db');

// Fonksiyonları direkt objenin içine yazıp export ediyoruz
const User = {
    findByEmail: async (email) => {
        const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        return result.rows[0];
    },
    create: async (userData) => {
        const { username, email, password } = userData;
        const result = await db.query(
            'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email',
            [username, email, password]
        );
        return result.rows[0];
    }
};

module.exports = User;