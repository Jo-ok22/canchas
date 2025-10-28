import express from "express";
import {
  getAllCanchasHandler,
  getCanchasByDisponibilidadHandler,
  getCanchasByNombreHandler,
  createCanchaHandler,
  updateCanchaHandler,
  deleteCanchaHandler
} from "../handlers/canchasHandlers.js";

import { upload } from "../config/uploadImage.js";

const routerCanchas = express.Router();

// GET: Obtener todas las canchas
routerCanchas.get("/", getAllCanchasHandler);

// GET: Buscar canchas por disponibilidad
// Ejemplo: /canchas/disponible?disponible=true
routerCanchas.get("/disponible", getCanchasByDisponibilidadHandler);

// GET: Buscar canchas por nombre
// Ejemplo: /canchas/nombre?nombre=futbol
routerCanchas.get("/nombre", getCanchasByNombreHandler);
//Post
routerCanchas.post("/", upload.single("imagen"), createCanchaHandler);
//Put
routerCanchas.put("/:id", upload.single("imagen"), updateCanchaHandler);

// DELETE: Eliminar cancha por ID
routerCanchas.delete("/:id", deleteCanchaHandler);



export default routerCanchas;



//!Los endpoints GET /disponible y /nombre están bien, solo asegurate de que el frontend envíe correctamente los queries (?disponible=true y ?nombre=futbol).