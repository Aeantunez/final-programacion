import { gql } from '@apollo/client';

// Consultas y mutaciones GraphQL contra el backend del Enunciado 2
export const GET_PRODUCTS = gql`
  query GetProducts {
    products {
      id
      name
      price
      stock
    }
  }
`;

export const CREATE_PRODUCT = gql`
  mutation CreateProduct($input: CreateProductInput!) {
    createProduct(input: $input) {
      id
      name
      price
      stock
    }
  }
`;
