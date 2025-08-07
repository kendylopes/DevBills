import type { FastifyReply, FastifyRequest } from "fastify";
import prisma from "../config/prisma";

<<<<<<< HEAD
export const getCategories = async (
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> => {

  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: "asc" },
    });

    reply.send(categories);

=======
export const getcategories = async (
  request: FastifyRequest,
  reply: FastifyReply,
): Promise<void> => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: "asc",
      },
    });
    reply.send(categories);
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4
  } catch (err) {
    request.log.error("Erro ao buscar categories", err);
    reply.status(500).send({ error: "Erro ao buscar categories" });
  }
<<<<<<< HEAD

}
=======
};
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4
