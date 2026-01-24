import { Router } from "express";
import {
  borrarServicio,
  crearServicio,
  editarServicio,
  listarServicios,
  obtenerServicioId,
  prueba,
} from "../controllers/servicios.controllers.js";
import validacionServicio from "../middlewares/validacionServicio.js";
import validacionIdServicio from "../middlewares/validacionidServicio.js";

const router = Router();
//aqui diseñamos todas las rutas para trabajar con los servicios
// get - post -put o patch - delete

router.route("/test").get(prueba);
//http://localhost:3000/api/servicios
router
  .route("/")
  .post([validacionServicio], crearServicio)
  .get(listarServicios);
router
  .route("/:id")
  .get(validacionServicio, obtenerServicioId)
  .put([validacionServicio, validacionIdServicio], editarServicio)
  .delete(validacionIdServicio, borrarServicio);

export default router;
