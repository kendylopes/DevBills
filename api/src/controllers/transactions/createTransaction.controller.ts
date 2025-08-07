import type { FastifyReply, FastifyRequest } from "fastify";
<<<<<<< HEAD

const createTransaction = async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
  const userId = "maluco"

  if (!userId) {
    reply.status(401).send({ error: "Usuário não autenticado" });
=======
import prisma from "../../config/prisma";
import { createTransactionSchema } from "../../schemas/transaction.schema"


export const createTransaction = async (
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> => {

  const userId = "maluco"

  if (!userId) {
    reply.status(401).send({ error: "Usuario não autenticado" })
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4

    return;
  }

<<<<<<< HEAD

}

export default createTransaction;
=======
  const result = createTransactionSchema.safeParse(request.body)

  if (!result.success) {
    const errorMessage = result.error.errors[0].message || "Validação de dados falhou"
    reply.status(400).send({ error: errorMessage })

    return;
  }

  const transaction = result.data

  try {

    const category = await prisma.category.findFirst({
      where: {
        id: transaction.categoryId,
        type: transaction.type
      }
    })
    if (!category) {
      reply.status(400).send({ error: "Categoria não encontrada" })

      return;
    }

    const parsedDate = new Date(transaction.date);

    const newTransaction = await prisma.transaction.create({
      data: {
        ...transaction,
        userId,
        date: parsedDate,
      },

      include: {
        category: true
      },

    })

    reply.status(201).send(newTransaction)


  } catch (err) {
    request.log.error("Erro ao criar transação", err)
    reply.status(500).send({ error: "Erro interno do servidor" })

  }
}
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4
