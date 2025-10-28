import mongoose from "mongoose";

const reservaSchema = new mongoose.Schema({
  cancha: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Cancha",
    required: true
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true
  },
  fechaReserva: {
    type: Date,
    required: true // fecha en que se usará la cancha
  },
  horaInicio: {
    type: String,
    required: true // ejemplo: "15:00"
  },
  horaFin: {
    type: String,
    required: true // ejemplo: "16:30"
  }
}, { timestamps: true });

export default mongoose.model("Reserva", reservaSchema);
