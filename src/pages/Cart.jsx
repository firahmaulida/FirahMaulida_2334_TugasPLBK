// src/pages/Cart.jsx
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, totalPrice, removeItem, updateQuantity, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <p style={{ fontSize: '3rem' }}>🛒</p>
        <h2>Keranjang Kosong</h2>
        <p style={{ color: '#888' }}>Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Keranjang Belanja</h2>

      {items.map((item) => (
        <div key={item.id} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '1rem',
          borderBottom: '1px solid #eee',
        }}>
          {/* Gambar */}
          <img
            src={item.image}
            alt={item.title}
            style={{ width: '65px', height: '65px', objectFit: 'contain', flexShrink: 0 }}
          />

          {/* Info Produk */}
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem' }}>
              {item.title.substring(0, 60)}...
            </h4>
            <p style={{ margin: 0, color: '#E67E22', fontWeight: 'bold' }}>
              ${item.price.toFixed(2)}
            </p>
          </div>

          {/* ✅ Kontrol Quantity (+/-) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#f5f5f5',
            borderRadius: '8px',
            padding: '0.25rem',
          }}>
            <button
              onClick={() => updateQuantity(item.id, -1)}
              style={{
                width: '32px', height: '32px',
                background: '#e74c3c', color: 'white',
                border: 'none', borderRadius: '6px',
                cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              −
            </button>
            <span style={{ minWidth: '28px', textAlign: 'center', fontWeight: 'bold', fontSize: '1rem' }}>
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, +1)}
              style={{
                width: '32px', height: '32px',
                background: '#27AE60', color: 'white',
                border: 'none', borderRadius: '6px',
                cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              +
            </button>
          </div>

          {/* Subtotal */}
          <p style={{ fontWeight: 'bold', minWidth: '70px', textAlign: 'right' }}>
            ${(item.price * item.quantity).toFixed(2)}
          </p>

          {/* Tombol Hapus */}
          <button
            onClick={() => removeItem(item.id)}
            style={{
              background: 'none', color: '#aaa',
              border: '1px solid #ddd', padding: '0.4rem 0.6rem',
              borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem',
            }}
            title="Hapus produk"
          >
            🗑
          </button>
        </div>
      ))}

      {/* Total & Checkout */}
      <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
        <p style={{ color: '#888', marginBottom: '0.25rem' }}>
          Total item: {items.reduce((s, i) => s + i.quantity, 0)}
        </p>
        <h3 style={{ margin: '0 0 1rem', fontSize: '1.5rem' }}>
          Total: <span style={{ color: '#E67E22' }}>${totalPrice.toFixed(2)}</span>
        </h3>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button
            onClick={clearCart}
            style={{
              padding: '0.75rem 1.5rem',
              background: 'white', color: '#e74c3c',
              border: '2px solid #e74c3c', borderRadius: '8px',
              fontSize: '1rem', cursor: 'pointer',
            }}
          >
            Kosongkan Keranjang
          </button>
          <button
            style={{
              padding: '0.75rem 2rem',
              background: '#27AE60', color: 'white',
              border: 'none', borderRadius: '8px',
              fontSize: '1rem', cursor: 'pointer',
            }}
          >
            Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
