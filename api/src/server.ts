<<<<<<< HEAD
import dotenv from "dotenv";
import app from "./app";
import initializeFirebaseAdmin from "./config/firebase";
import prisma, { prismaConnect } from "./config/prisma";
import { initializeGlobalCategories } from "./services/globalCategories.service";
dotenv.config();
=======
import app from "./app";
import prisma, { prismaConnect } from "./config/prisma";
import { initializeGlobalCategories } from "./services/globalCategories.service";
import initializeFirebaseAdmin from "./config/firebase";
import { env } from "./config/env";
>>>>>>> d9a73d270d50f29f888b0971e933f1f29a29d9a4

if (env.NODE_ENV === "dev") {
}

const PORT = env.PORT;

initializeFirebaseAdmin();

const startServer = async () => {
	try {

		await prismaConnect();

		await initializeGlobalCategories();

		await app.listen({ port: PORT }).then(() => {
			console.log(`Servidor is running on port ${PORT}`)
		})
	} catch (err) {
		console.error("err", err);
	}
};

startServer()