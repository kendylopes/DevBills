<<<<<<< HEAD
import type { FastifyInstance } from 'fastify';
import categoryRoutes from './category.routes';
import transactionRoutes from './transaction.routes';

async function routes(fastify: FastifyInstance): Promise<void> {

  fastify.get('/health', async () => {
    return {
      status: 'ok',
      message: 'DevBills API is running',
    };
  });

  fastify.register(categoryRoutes, { prefix: '/categories' });
  fastify.register(transactionRoutes, { prefix: '/transactions' });

=======
import type { FastifyInstance } from "fastify";
import categoryRoutes from "./category.routes";
import { transactionRoutes } from "./transaction.routes";

async function routes(fastify: FastifyInstance): Promise<void> {
  fastify.get("/health", async () => {
    return {
      status: "ok",
      message: "DevBills API is running",
    };
  });

  fastify.register(categoryRoutes, { prefix: "/categories" });
  fastify.register(transactionRoutes, { prefix: "/transactions" });
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4
}

export default routes;
