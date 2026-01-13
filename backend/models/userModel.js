const db = require('../config/db');

const User = {
    create: async (username, email, hashedPassword) => {
        const query = 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email';
        const values = [username, email, hashedPassword];
        const { rows } = await db.query(query, values);
        return rows[0];
    },
    findByEmail: async (email) => {
        const query = 'SELECT * FROM users WHERE email = $1';
        const { rows } = await db.query(query, [email]);
        return rows[0];
    }
};

module.exports = User;