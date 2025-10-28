import express from "express";
import morgan from "morgan";
import cors from "cors";
import routerCanchas from "./routes/canchasRoutes.js";
import routerUsuarios from "./routes/usuariosRoutes.js";
import routerReservas from "./routes/reservasRoutes.js";

const server = express();

server.use(morgan("dev"));
server.use(cors());
server.use(express.json());

server.use("/canchas", routerCanchas); // <-- ESTA LÍNEA
server.use("/usuarios", routerUsuarios);
server.use("/reservas", routerReservas);

export default server;
