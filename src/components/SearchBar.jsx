// src/components/SearchBar.jsx
export default function SearchBar({ value, onChange }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      background: '#f5f5f5',
      border: '2px solid #ddd',
      borderRadius: '30px',
      padding: '0.4rem 1rem',
      marginBottom: '1.5rem',
      maxWidth: '480px',
      transition: 'border-color 0.2s',
    }}
    onFocus={(e) => e.currentTarget.style.borderColor = '#1B4F72'}
    onBlur={(e) => e.currentTarget.style.borderColor = '#ddd'}
    >
      <span style={{ marginRight: '0.5rem', color: '#888', fontSize: '1.1rem' }}>🔍</span>
      <input
        type="text"
        placeholder="Cari produk..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          border: 'none',
          background: 'transparent',
          outline: 'none',
          fontSize: '1rem',
          width: '100%',
          color: '#333',
        }}
      />
      {/* Tombol Clear */}
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            border: 'none',
            background: 'none',
            cursor: 'pointer',
            color: '#aaa',
            fontSize: '1.1rem',
            lineHeight: 1,
            padding: 0,
          }}
          title="Hapus pencarian"
        >
          ✕
        </button>
      )}
    </div>
  );
}
