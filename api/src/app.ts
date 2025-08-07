<<<<<<< HEAD
import cors from '@fastify/cors';
import Fastify from 'fastify';
import type { FastifyInstance } from 'fastify';
import { env } from "./config/env";
import routes from './routes';
=======
import Fastify from "fastify";
import type { FastifyInstance } from "fastify";
import { env } from "./config/env";
import routes from "./routes";
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4

const app: FastifyInstance = Fastify({
  logger: {
    level: env.NODE_ENV === "dev" ? "test" : "error",
  },
});

<<<<<<< HEAD
app.register(cors)

app.register(routes, { prefix: '/api' });

=======
app.register(routes, { prefix: "/api" });
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4

export default app;
