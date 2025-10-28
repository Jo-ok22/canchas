import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  apellido: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  rol: {
    type: String,
    enum: ["cliente", "admin"], // solo puede ser cliente o admin
    required: true
  },
  codigoAdmin: {
    type: String, // solo se usará si es admin
    required: function() {
      return this.rol === "admin"; // obligatorio solo si es admin
    }
  },
  password: {
    type: String, // solo para clientes
    required: function() {
      return this.rol === "cliente"; // obligatorio solo si es cliente
    }
  }
}, { timestamps: true }); // timestamps agrega fecha de creación y actualización

export default mongoose.model("Usuario", userSchema);
