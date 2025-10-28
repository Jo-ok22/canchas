import {
  createReserva,
  findAllReservas,
  updateEstadoReserva, deleteReservaById
} from "../controllers/reservasControllers.js";

// POST: Crear nueva reserva
export const createReservaHandler = async (req, res) => {
  try {
    const { usuarioId, canchaId, fechaReserva, horaInicio, horaFin } = req.body;
    const reserva = await createReserva({ usuarioId, canchaId, fechaReserva, horaInicio, horaFin });
    res.status(201).json(reserva);
  } catch (error) {
    res.status(500).json({ message: "Error al crear reserva", error: error.message });
  }
};

// GET: Obtener todas las reservas
export const getAllReservasHandler = async (req, res) => {
  try {
    const reservas = await findAllReservas();
    res.status(200).json(reservas);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener reservas", error: error.message });
  }
};

// PUT: Cambiar estado de una reserva
export const updateEstadoReservaHandler = async (req, res) => {
  try {
    const { id } = req.params; // ID de la reserva
    const { nuevoEstado } = req.body; // true o false
    const reserva = await updateEstadoReserva({ reservaId: id, nuevoEstado });
    res.status(200).json(reserva);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar estado de reserva", error: error.message });
  }
};


// DELETE: eliminar reserva
export const deleteReservaHandler = async (req, res) => {
  try {
    const { id } = req.params; // ID de la reserva
    const reserva = await deleteReservaById(id);
    res.status(200).json({ message: "Reserva eliminada correctamente", reserva });
  } catch (error) {
    res.status(404).json({ message: "Error al eliminar reserva", error: error.message });
  }
};
