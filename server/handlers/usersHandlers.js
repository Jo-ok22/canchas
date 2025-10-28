import {
  findAllUsuarios,
  findUsuarioById,
  createNewUsuario,
  updateUsuarioById,
  deleteUsuarioById, loginUsuario
} from "../controllers/usuariosControllers.js";

// GET: Obtener todos los usuarios
export const getAllUsuariosHandler = async (req, res) => {
  try {
    const usuarios = await findAllUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener usuarios", error: error.message });
  }
};

// GET: Obtener usuario por ID
export const getUsuarioByIdHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await findUsuarioById(id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: "Error al buscar usuario", error: error.message });
  }
};

// POST: Crear usuario
export const createUsuarioHandler = async (req, res) => {
  try {
    const usuario = await createNewUsuario(req.body);
    res.status(201).json(usuario);
  } catch (error) {
    res.status(500).json({ message: "Error al crear usuario", error: error.message });
  }
};

// PUT: Actualizar usuario
export const updateUsuarioHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await updateUsuarioById(id, req.body);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar usuario", error: error.message });
  }
};

// DELETE: Eliminar usuario
export const deleteUsuarioHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await deleteUsuarioById(id);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar usuario", error: error.message });
  }
};





// POST: login de usuario
export const loginUsuarioHandler = async (req, res) => {
  try {
    const { nombre, password } = req.body;
    const usuario = await loginUsuario({ nombre, password });
    res.status(200).json({ message: "Login exitoso", usuario });
  } catch (error) {
    res.status(401).json({ message: "Error en login", error: error.message });
  }
};
