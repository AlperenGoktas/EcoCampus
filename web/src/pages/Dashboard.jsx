import { useEffect, useState } from 'react';
import API from '../api';

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const { data } = await API.get('/products');
    setProducts(data);
  };

  const deleteProduct = async (id) => {
    if (window.confirm("Bu ilanı silmek istediğine emin misin?")) {
      await API.delete(`/products/${id}`);
      fetchProducts(); // Listeyi güncelle
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>EcoCampus İlan Yönetimi</h1>
      <table border="1" width="100%" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>İlan Başlığı</th>
            <th>Fiyat</th>
            <th>Kategori</th>
            <th>İşlem</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.price === "0" || p.price === 0 ? "🎁 Bağış" : `${p.price} TL`}</td>
              <td>{p.category_name}</td>
              <td>
                <button onClick={() => deleteProduct(p.id)} style={{ color: 'red' }}>Sil</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Dashboard;