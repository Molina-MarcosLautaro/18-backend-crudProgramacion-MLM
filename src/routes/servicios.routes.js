import { Router } from "express";
import { prueba } from "../controllers/servicios.controllers.js";

const router = Router();
// aqui diseñamos todas las rutas para trabajar con los servicios
// get - post - put o patch - delete

router.route("/test").get(prueba);
rputer.route("/").post(crearServicios);

export default router;
