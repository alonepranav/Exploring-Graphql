const schema = `#graphql
    type User {
        id: ID!
        name: String! 
        email: String!
        role: String!
        avatar: String!
        createdAt: String
        updatedAt: String
    }
 
    type Query { 
        getAllUsers : [User!]!
    }

    type AddUserResponse {
    user: User
    message: String!
    }

    type Mutation {
        addUser(name: String!, email: String!, role: String!, avatar: String!):  AddUserResponse
    }

`

export default schema;