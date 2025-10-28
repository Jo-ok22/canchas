import Reserva from "../model/reservas.js";
import Cancha from "../model/Canchas.js";
import Usuario from "../model/Users.js";
import { sendEmail } from "../config/emailconfig.js"; // <-- tu archivo de nodemailer

// Crear reserva
export const createReserva = async ({ usuarioId, canchaId, fechaReserva, horaInicio, horaFin }) => {
  const cancha = await Cancha.findById(canchaId);
  if (!cancha) throw new Error("Cancha no encontrada");
  if (!cancha.disponible) throw new Error("La cancha ya está reservada");

  const usuario = await Usuario.findById(usuarioId);
  if (!usuario) throw new Error("Usuario no encontrado");

  const reserva = new Reserva({
    usuario: usuarioId,
    cancha: canchaId,
    fechaReserva,
    horaInicio,
    horaFin
  });

  await reserva.save();

  // Marcar la cancha como no disponible
  cancha.disponible = false;
  await cancha.save();

  // --- Enviar email al usuario ---
  const subject = "Reserva confirmada ✔️";
  const text = `Hola ${usuario.nombre}, tu reserva en la cancha "${cancha.nombreDeporte}" para el día ${fechaReserva} de ${horaInicio} a ${horaFin} fue confirmada con éxito.`;
  await sendEmail(usuario.email, subject, text);

  return reserva;
};








// import Reserva from "../model/reservas.js";
// import Cancha from "../model/Canchas.js";
// import Usuario from "../model/Users.js";

// // Crear reserva
// export const createReserva = async ({ usuarioId, canchaId, fechaReserva, horaInicio, horaFin }) => {
//   const cancha = await Cancha.findById(canchaId);
//   if (!cancha) throw new Error("Cancha no encontrada");

//   if (!cancha.disponible) throw new Error("La cancha ya está reservada");

//   const usuario = await Usuario.findById(usuarioId);
//   if (!usuario) throw new Error("Usuario no encontrado");

//   const reserva = new Reserva({
//     usuario: usuarioId,
//     cancha: canchaId,
//     fechaReserva,
//     horaInicio,
//     horaFin
//   });

//   await reserva.save();

//   // Marcar la cancha como no disponible
//   cancha.disponible = false;
//   await cancha.save();

//   return reserva;
// };


// Obtener todas las reservas
export const findAllReservas = async () => {
  return await Reserva.find()
    .populate("usuario", "nombre apellido")
    .populate("cancha", "nombreDeporte disponible");
};

// Cambiar estado de reserva: cualquier usuario puede hacerlo
export const updateEstadoReserva = async ({ reservaId, nuevoEstado }) => {
  const reserva = await Reserva.findByIdAndUpdate(reservaId, { estado: nuevoEstado }, { new: true });
  if (!reserva) throw new Error("Reserva no encontrada");

  // Opcional: si la reserva se activa, marcar cancha como no disponible
  await Cancha.findByIdAndUpdate(reserva.cancha, { disponible: nuevoEstado });

  return reserva;
};


// Borrar reserva por ID
export const deleteReservaById = async (reservaId) => {
  const reserva = await Reserva.findByIdAndDelete(reservaId);
  if (!reserva) throw new Error("Reserva no encontrada");
  return reserva;
};
