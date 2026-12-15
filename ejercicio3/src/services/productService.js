// Capa de consumo de datos: los componentes NO saben que existe GraphQL ni Apollo.
import { apolloClient } from '../api/apolloClient';
import { CREATE_PRODUCT, GET_PRODUCTS } from '../api/productQueries';

export async function fetchProducts() {
  const { data } = await apolloClient.query({
    query: GET_PRODUCTS,
    fetchPolicy: 'network-only', // siempre trae datos frescos del backend
  });
  return data.products;
}

export async function createProduct({ name, price, stock }) {
  const { data } = await apolloClient.mutate({
    mutation: CREATE_PRODUCT,
    variables: { input: { name, price: Number(price), stock: Number(stock) } },
  });
  return data.createProduct;
}
