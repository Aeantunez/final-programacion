// Carga las variables del archivo .env (si existe) usando la función nativa de Node.
try {
  process.loadEnvFile();
} catch {
  // No hay .env: se usan las variables del sistema o los valores por defecto
}

export const MONGODB_URI = process.env.MONGODB_URI ?? '';

// Si hay MONGODB_URI se persiste en MongoDB; si no, se usa el repositorio en memoria.
export const useMongo = MONGODB_URI !== '';
