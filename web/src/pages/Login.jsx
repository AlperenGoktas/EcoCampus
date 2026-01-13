import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token); // Token'ı tarayıcıya kaydet
      navigate('/dashboard'); // Panele yönlendir
    } catch (err) {
      alert("Giriş başarısız! Bilgilerini kontrol et.");
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>EcoCampus Yönetici Girişi</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="E-posta" onChange={(e) => setEmail(e.target.value)} required /><br/><br/>
        <input type="password" placeholder="Şifre" onChange={(e) => setPassword(e.target.value)} required /><br/><br/>
        <button type="submit">Giriş Yap</button>
      </form>
    </div>
  );
};

export default Login;