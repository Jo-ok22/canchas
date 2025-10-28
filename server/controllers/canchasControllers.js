import Cancha from "../model/Canchas.js";

// Solo lógica de base de datos, sin req/res

export const findAllCanchas = async () => {
  return await Cancha.find();
};

export const findCanchasByDisponibilidad = async (disponible) => {
  return await Cancha.find({ disponible });
};

export const findCanchasByNombre = async (nombre) => {
  return await Cancha.find({ nombre: { $regex: nombre, $options: "i" } });
};

export const createNewCancha = async (data) => {
  const nuevaCancha = new Cancha(data);
  return await nuevaCancha.save();
};

export const updateCanchaById = async (id, data) => {
  return await Cancha.findByIdAndUpdate(id, data, { new: true });
};

export const deleteCanchaById = async (id) => {
  return await Cancha.findByIdAndDelete(id);
};
