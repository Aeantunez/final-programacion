import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

// URL del backend NestJS (se puede cambiar con la variable VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/graphql';

export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: API_URL }),
  cache: new InMemoryCache(),
});
