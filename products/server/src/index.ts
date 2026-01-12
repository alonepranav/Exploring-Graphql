import dotenv from 'dotenv';
dotenv.config();
import { startStandaloneServer } from '@apollo/server/standalone';
import { resolvers } from './graphql/resolvers';
import { ApolloServer } from '@apollo/server';
import { typeDefs } from './graphql/schema';
import { ConnectDB } from './db/ConnectDB';

const server = new ApolloServer({
    typeDefs: typeDefs,
    resolvers: resolvers
});

ConnectDB();

const startAppoloServer = async () => {
    const r = await startStandaloneServer(server, {
        listen: { port: 5000 }
    })
    console.log(r)
};

startAppoloServer();