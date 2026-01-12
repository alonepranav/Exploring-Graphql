import { startStandaloneServer, } from "@apollo/server/standalone";
import { ApolloServer, } from "@apollo/server";
import ConenctDB from "./db/ConnectDB.ts";
import schema from "./graphql/schema.ts";
import resolvers from "./graphql/resolvers.ts";

const server = new ApolloServer({
    typeDefs: schema,
    resolvers: resolvers
});

ConenctDB();

const startAppoloServer = async () => {
    const r = await startStandaloneServer(server, {
        listen: {
            port: 5000
        }
    })
    console.log(r)
}

startAppoloServer()