import express from "express";
import {
  createReservaHandler,
  getAllReservasHandler,
  updateEstadoReservaHandler, deleteReservaHandler
} from "../handlers/reservaHandlers.js";

const routerReservas = express.Router();

// POST: Crear nueva reserva
routerReservas.post("/", createReservaHandler);

// GET: Obtener todas las reservas
routerReservas.get("/", getAllReservasHandler);

// PUT: Actualizar estado de reserva
// Ejemplo: /reservas/:id con body { "nuevoEstado": false }
routerReservas.put("/:id", updateEstadoReservaHandler);

// Eliminar reserva
routerReservas.delete("/:id", deleteReservaHandler);
export default routerReservas;
