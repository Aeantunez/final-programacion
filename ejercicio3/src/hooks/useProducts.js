import { useEffect, useState } from 'react';
import { createProduct, fetchProducts } from '../services/productService';

// Hook personalizado: maneja el estado (lista, carga, error) y usa el service para los datos.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      setProducts(await fetchProducts());
    } catch (e) {
      setError(e.message || 'No se pudieron cargar los productos');
    } finally {
      setLoading(false);
    }
  };

  // Carga inicial al montar el componente
  useEffect(() => {
    loadProducts();
  }, []);

  // Registra un producto y lo agrega a la lista. Si falla, el error lo maneja el formulario.
  const addProduct = async (product) => {
    const created = await createProduct(product);
    setProducts((prev) => [...prev, created]);
    return created;
  };

  return { products, loading, error, reload: loadProducts, addProduct };
}
