import type { FastifyInstance } from "fastify";
<<<<<<< HEAD
import createTransaction from "../controllers/transactions/createTransaction.controller";

const transactionRoutes = async (fastify: FastifyInstance) => {

  fastify.route({
    method: 'POST',
    url: '/',
    schema: {

    },
    handler: createTransaction,
  })

}

export default transactionRoutes;
=======
import { zodToJsonSchema } from "zod-to-json-schema"
import { createTransaction } from "../controllers/transactions/createTransaction.controller";
import { createTransactionSchema, getTransactionsSchema } from "../schemas/transaction.schema";
import { getTransactions } from "../controllers/transactions/getTransactions.controller";

export const transactionRoutes = async (fastify: FastifyInstance) => {
  //criação
  fastify.route({
    method: "POST",
    url: "/",
    schema: {
      body: zodToJsonSchema(createTransactionSchema),
    },
    handler: createTransaction,
  });

  //Buscar com filtros
  fastify.route({
    method: "GET",
    url: "/",
    schema: {
      querystring: zodToJsonSchema(getTransactionsSchema),
    },
    handler: getTransactions,
  })
}
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4
