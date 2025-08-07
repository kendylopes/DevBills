import type { FastifyInstance } from "fastify";
<<<<<<< HEAD
import { getCategories } from "../controllers/category.controller";

const categoryRoutes = async (fastify: FastifyInstance): Promise<void> => {

  fastify.get("/", getCategories);

};

export default categoryRoutes;
=======
import { getcategories } from "../controllers/category.controller";

const categoryRoutes = async (fastify: FastifyInstance): Promise<void> => {
  fastify.get("/", getcategories);
};

export default categoryRoutes;
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4
