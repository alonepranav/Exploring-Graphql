import { Add_Users, Get_Users } from "../service/UserService.ts";

const resolvers = {
    Query: {
        getAllUsers: Get_Users
    },
    Mutation: {
        addUser: Add_Users
    }
}

export default resolvers;