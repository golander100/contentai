import { createServer } from 'node:http';
import { createYoga } from 'graphql-yoga';
import { createSchema } from 'graphql-yoga';
import { typeDefs } from './graphql/schema.js';
import { resolvers } from './graphql/resolvers.js';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT || 4000;

const schema = createSchema({
    typeDefs,
    resolvers,
});

const yoga = createYoga({
    schema,
    graphiql: true,
});

const server = createServer(yoga);

server.listen(port, () => {
    console.info(`Server is running on http://localhost:${port}/graphql`);
});
