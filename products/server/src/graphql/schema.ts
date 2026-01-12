import { gql } from 'graphql-tag';

export const typeDefs = gql`#graphql
    type Product {
        productId: String!
        title: String!
        description: String!
        price: Float!
        image: [String!]!
        category: String!
    }

    type Query {
        products: [Product!]!
        product(productId: String!): Product
    }

    type CreateProductResponse {
        success: Boolean!
        product: Product
        message: String!
    }

    type deleteProductResponse {
        success: Boolean!
        productId: String!
        message: String!
    }

    type updateProductResponse {
        success: Boolean!
        productId: String!
        message: String!
    }

    type Mutation {
        createProduct(
            title: String!
            description: String!
            price: Float!
            image: [String!]!
            category: String!
        ): CreateProductResponse,

        updateProduct(
            productId: String!
            title: String!
            description: String!
            price: Float!
            image: [String!]!
            category: String!
        ): updateProductResponse,

        deleteProduct(
            productId: String!
        ): deleteProductResponse
    }
`;