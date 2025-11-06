const User = require("../models/user.model");

//Obtener todos los ususarios
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener usuarios", error });
  }
};

const createUser = async (req, res) => {
  try {
    const userData = req.body;
    const nuevoUsuario = await User.create(userData);
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ message: "Error al crear usuario", error });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioEliminado = await User.findByIdAndDelete(id);
    if (!usuarioEliminado) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.status(200).json({ message: "Usuario eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al eliminar usuario", error });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const datosActualizados = req.body;
    const usuarioActualizado = await User.findByIdAndUpdate(
      id,
      datosActualizados,
      { new: true }
    );
    res.status(200).json(usuarioActualizado);
  } catch (error) {
    res.status(500).json({ message: "Error al actualizar usuario", error });
  }
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
};
