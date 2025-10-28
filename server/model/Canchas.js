import mongoose from "mongoose";

const canchaSchema = new mongoose.Schema({
  nombreDeporte: {
    type: String, // fútbol, rugby, tenis, hockey, etc.
    required: true
  },
  precio: {
    type: Number,
    required: true
  },
  disponible: {
    type: Boolean,
    default: true // por defecto la cancha está libre
  },
  descripcion: {
    type: String
  },
   imagen: {
    type: String // guardará la ruta de la imagen (por ejemplo: "utils/img/futbol1.jpg")
  }
}, { timestamps: true });

export default mongoose.model("Cancha", canchaSchema);
