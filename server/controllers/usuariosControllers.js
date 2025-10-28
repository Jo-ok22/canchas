import Usuario from "../model/Users.js";


// Obtener todos los usuarios
export const findAllUsuarios = async () => {
  return await Usuario.find();
};

// Buscar usuario por ID
export const findUsuarioById = async (id) => {
  return await Usuario.findById(id);
};

// Crear un nuevo usuario
export const createNewUsuario = async (data) => {
  const nuevoUsuario = new Usuario(data);
  return await nuevoUsuario.save();
};

// Actualizar usuario por ID
export const updateUsuarioById = async (id, data) => {
  return await Usuario.findByIdAndUpdate(id, data, { new: true });
};

// Eliminar usuario por ID
export const deleteUsuarioById = async (id) => {
  return await Usuario.findByIdAndDelete(id);
};




// Login: buscar usuario por nombre y password
export const loginUsuario = async ({ nombre, password }) => {
  const usuario = await Usuario.findOne({ nombre, password });
  if (!usuario) throw new Error("Usuario o contraseña incorrectos");
  return usuario;
};
