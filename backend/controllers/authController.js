const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    // Terminalde verinin gelip gelmediğini görmek için bu satırı ekledik
    console.log("Postman'den gelen veri:", req.body);

    try {
        const { username, email, password } = req.body;

        // Gelen veri boş mu kontrolü (Hata tespiti için)
        if (!username || !email || !password) {
            return res.status(400).json({ error: "Lütfen tüm alanları doldurun (username, email, password)" });
        }
        
        // 1. Şifreyi tuzla ve şifrele (Bcrypt)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 2. Şifrelenmiş halini kaydet
        const newUser = await User.create(username, email, hashedPassword);
        res.status(201).json(newUser);
    } catch (err) {
        console.error("Kayıt Hatası Detayı:", err);
        res.status(500).json({ error: err.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findByEmail(email);
        
        if (!user) return res.status(404).json({ message: "Kullanıcı bulunamadı" });

        // 3. Şifreyi kontrol et (Bcrypt ile karşılaştır)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Geçersiz şifre" });

        // 4. Token üret
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '1d' });
        
        res.json({ 
            token, 
            user: { id: user.id, username: user.username } 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};