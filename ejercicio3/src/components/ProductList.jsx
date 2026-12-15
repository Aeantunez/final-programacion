function ProductItem({ product }) {
  const hasStock = product.stock > 0;
  return (
    <tr>
      <td>{product.name}</td>
      <td>${product.price.toFixed(2)}</td>
      <td>{product.stock}</td>
      <td>
        <span className={hasStock ? 'badge ok' : 'badge out'}>
          {hasStock ? 'Disponible' : 'Agotado'}
        </span>
      </td>
    </tr>
  );
}

export function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="empty">No hay productos para mostrar.</p>;
  }

  return (
    <table className="products">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Estado</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <ProductItem key={p.id} product={p} />
        ))}
      </tbody>
    </table>
  );
}
