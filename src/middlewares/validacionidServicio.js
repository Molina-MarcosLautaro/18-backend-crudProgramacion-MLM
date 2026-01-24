import { param } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";

const validacionIdServicio = [
  param("id").isMongoId().withMessage("El ID del servicio no es válido"),
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validacionIdServicio;
