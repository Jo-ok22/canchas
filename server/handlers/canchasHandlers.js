
import {
  findAllCanchas,
  findCanchasByDisponibilidad,
  findCanchasByNombre,
  createNewCancha,
  updateCanchaById,
  deleteCanchaById
} from "../controllers/canchasControllers.js";

// GET todas las canchas
export const getAllCanchasHandler = async (req, res) => {
  try {
    const canchas = await findAllCanchas();
    res.status(200).json(canchas);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener canchas", error: error.message });
  }
};

// GET canchas por disponibilidad
export const getCanchasByDisponibilidadHandler = async (req, res) => {
  try {
    const { disponible } = req.query;
    const canchas = await findCanchasByDisponibilidad(disponible === "true");
    res.status(200).json(canchas);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar canchas por disponibilidad", error: error.message });
  }
};

// GET canchas por nombre
export const getCanchasByNombreHandler = async (req, res) => {
  try {
    const { nombre } = req.query;
    const canchas = await findCanchasByNombre(nombre);
    res.status(200).json(canchas);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar canchas por nombre", error: error.message });
  }
};

// POST: crear nueva cancha con imagen
export const createCanchaHandler = async (req, res) => {
  try {
    const data = {
      ...req.body,
      imagen: req.file ? `utils/img/${req.file.filename}` : null
    };
    const cancha = await createNewCancha(data);
    res.status(201).json(cancha);
  } catch (error) {
    res.status(500).json({ message: "Error al crear cancha", error: error.message });
  }
};

// PUT: actualizar cancha (con o sin imagen)
export const updateCanchaHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const data = {
      ...req.body,
      ...(req.file && { imagen: `utils/img/${req.file.filename}` })
    };
    const cancha = await updateCanchaById(id, data);
    if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
    res.status(200).json(cancha);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar cancha", error: error.message });
  }
};

// DELETE cancha
export const deleteCanchaHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const cancha = await deleteCanchaById(id);
    if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
    res.status(200).json({ message: "Cancha eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar cancha", error: error.message });
  }
};









// import {
//   findAllCanchas,
//   findCanchasByDisponibilidad,
//   findCanchasByNombre,
//   createNewCancha,
//   updateCanchaById,
//   deleteCanchaById
// } from "../controllers/canchasControllers.js";

// // GET: Obtener todas las canchas
// export const getAllCanchasHandler = async (req, res) => {
//   try {
//     const canchas = await findAllCanchas();
//     res.status(200).json(canchas);
//   } catch (error) {
//     res.status(500).json({ message: "Error al obtener canchas", error: error.message });
//   }
// };

// // GET: Buscar canchas por disponibilidad
// export const getCanchasByDisponibilidadHandler = async (req, res) => {
//   try {
//     const { disponible } = req.query;
//     const canchas = await findCanchasByDisponibilidad(disponible === "true");
//     res.status(200).json(canchas);
//   } catch (error) {
//     res.status(500).json({ message: "Error al buscar canchas por disponibilidad", error: error.message });
//   }
// };

// // GET: Buscar canchas por nombre
// export const getCanchasByNombreHandler = async (req, res) => {
//   try {
//     const { nombre } = req.query;
//     const canchas = await findCanchasByNombre(nombre);
//     res.status(200).json(canchas);
//   } catch (error) {
//     res.status(500).json({ message: "Error al buscar canchas por nombre", error: error.message });
//   }
// };

// //? --- POST: Crear nueva cancha con imagen ---
// export const createCanchaHandler = async (req, res) => {
//   try {
//     const data = {
//       ...req.body,
//       imagen: req.file ? `utils/img/${req.file.filename}` : null
//     };

//     const cancha = await createNewCancha(data);
//     res.status(201).json(cancha);
//   } catch (error) {
//     res.status(500).json({ message: "Error al crear cancha", error: error.message });
//   }
// };



// //!antiguo POST: Crear nueva cancha
// // export const createCanchaHandler = async (req, res) => {
// //   try {
// //     const cancha = await createNewCancha(req.body);
// //     res.status(201).json(cancha);
// //   } catch (error) {
// //     res.status(500).json({ message: "Error al crear cancha", error: error.message });
// //   }
// // };

// // --- PUT: Actualizar cancha (con o sin imagen) ---
// export const updateCanchaHandler = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const data = {
//       ...req.body,
//       ...(req.file && { imagen: `utils/img/${req.file.filename}` })
//     };

//     const cancha = await updateCanchaById(id, data);
//     if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });

//     res.status(200).json(cancha);
//   } catch (error) {
//     res.status(500).json({ message: "Error al actualizar cancha", error: error.message });
//   }
// };



// //!antiguo PUT: Actualizar cancha
// // export const updateCanchaHandler = async (req, res) => {
// //   try {
// //     const { id } = req.params;
// //     const cancha = await updateCanchaById(id, req.body);
// //     if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
// //     res.status(200).json(cancha);
// //   } catch (error) {
// //     res.status(500).json({ message: "Error al actualizar cancha", error: error.message });
// //   }
// // };

// // DELETE: Eliminar cancha
// export const deleteCanchaHandler = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const cancha = await deleteCanchaById(id);
//     if (!cancha) return res.status(404).json({ message: "Cancha no encontrada" });
//     res.status(200).json({ message: "Cancha eliminada correctamente" });
//   } catch (error) {
//     res.status(500).json({ message: "Error al eliminar cancha", error: error.message });
//   }
// };
