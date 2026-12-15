import { useState } from 'react';

const EMPTY_FORM = { name: '', price: '', stock: '' };

export function ProductForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Validaciones básicas también en el front (el backend vuelve a validar)
    if (!form.name.trim()) return setError('El nombre es obligatorio');
    if (Number(form.price) < 0) return setError('El precio no puede ser negativo');
    if (Number(form.stock) < 0) return setError('El stock no puede ser negativo');

    setSaving(true);
    try {
      await onSubmit({ ...form, name: form.name.trim() });
      setForm(EMPTY_FORM);
    } catch (err) {
      setError(err.message || 'No se pudo registrar el producto');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Registrar producto</h2>
      <input name="name" placeholder="Nombre" value={form.name} onChange={handleChange} required />
      <input name="price" type="number" step="0.01" min="0" placeholder="Precio" value={form.price} onChange={handleChange} required />
      <input name="stock" type="number" step="1" min="0" placeholder="Stock" value={form.stock} onChange={handleChange} required />
      <button type="submit" disabled={saving}>
        {saving ? 'Guardando...' : 'Registrar'}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
