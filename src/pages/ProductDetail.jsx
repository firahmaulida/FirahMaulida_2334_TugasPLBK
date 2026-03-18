// src/pages/ProductDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';

export default function ProductDetail() {
  const { id } = useParams(); // Ambil ID dari URL
  const navigate = useNavigate();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // Reset pesan setelah 2 detik
  };

  if (loading) return <Loading />;
  if (error) return <p style={{ color: 'red', padding: '2rem' }}>Error: {error}</p>;
  if (!product) return null;

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      {/* Tombol Kembali */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '1.5rem',
          padding: '0.5rem 1.2rem',
          background: '#EBF5FB',
          color: '#1B4F72',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}
      >
        ← Kembali
      </button>

      <div style={{
        display: 'flex',
        gap: '2rem',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
      }}>
        {/* Gambar Produk */}
        <div style={{
          flex: '0 0 280px',
          background: '#f9f9f9',
          borderRadius: '12px',
          padding: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <img
            src={product.image}
            alt={product.title}
            style={{ width: '100%', maxHeight: '300px', objectFit: 'contain' }}
          />
        </div>

        {/* Info Produk */}
        <div style={{ flex: 1, minWidth: '250px' }}>
          {/* Badge Kategori */}
          <span style={{
            background: '#EBF5FB',
            color: '#1B4F72',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.8rem',
            textTransform: 'capitalize',
            fontWeight: 'bold',
          }}>
            {product.category}
          </span>

          <h2 style={{ margin: '0.75rem 0', lineHeight: 1.4 }}>{product.title}</h2>

          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <span style={{ color: '#F39C12', fontSize: '1.1rem' }}>
              {'★'.repeat(Math.round(product.rating?.rate || 0))}
              {'☆'.repeat(5 - Math.round(product.rating?.rate || 0))}
            </span>
            <span style={{ color: '#666', fontSize: '0.9rem' }}>
              {product.rating?.rate} ({product.rating?.count} ulasan)
            </span>
          </div>

          {/* Harga */}
          <p style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#E67E22',
            margin: '0.5rem 0 1rem',
          }}>
            ${product.price.toFixed(2)}
          </p>

          {/* Deskripsi */}
          <p style={{ color: '#555', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          {/* Tombol Tambah ke Keranjang */}
          <button
            onClick={handleAddToCart}
            style={{
              padding: '0.85rem 2rem',
              background: added ? '#27AE60' : '#1B4F72',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'background 0.3s',
              width: '100%',
            }}
          >
            {added ? '✓ Ditambahkan ke Keranjang!' : '+ Tambah ke Keranjang'}
          </button>
        </div>
      </div>
    </div>
  );
}
