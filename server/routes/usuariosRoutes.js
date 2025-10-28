import express from "express";
import {
  getAllUsuariosHandler,
  getUsuarioByIdHandler,
  createUsuarioHandler,
  updateUsuarioHandler,
  deleteUsuarioHandler, loginUsuarioHandler
} from "../handlers/usersHandlers.js";

const routerUsuarios = express.Router();

// Rutas
routerUsuarios.get("/", getAllUsuariosHandler);
routerUsuarios.get("/:id", getUsuarioByIdHandler);
routerUsuarios.post("/", createUsuarioHandler);
routerUsuarios.put("/:id", updateUsuarioHandler);
routerUsuarios.delete("/:id", deleteUsuarioHandler);
// Login
routerUsuarios.post("/login", loginUsuarioHandler);

export default routerUsuarios;
