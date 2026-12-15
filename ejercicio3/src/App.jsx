import { useState } from 'react';
import { useProducts } from './hooks/useProducts';
import { ProductForm } from './components/ProductForm';
import { ProductList } from './components/ProductList';
import { SearchBar } from './components/SearchBar';
import './App.css';

function App() {
  const { products, loading, error, reload, addProduct } = useProducts();
  const [search, setSearch] = useState('');

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <main className="container">
      <h1>Tienda · Productos</h1>

      <ProductForm onSubmit={addProduct} />

      <section>
        <SearchBar value={search} onChange={setSearch} />

        {loading && <p className="loading">Cargando productos...</p>}

        {error && (
          <div className="error">
            <p>Error: {error}</p>
            <button onClick={reload}>Reintentar</button>
          </div>
        )}

        {!loading && !error && <ProductList products={filtered} />}
      </section>
    </main>
  );
}

export default App;
