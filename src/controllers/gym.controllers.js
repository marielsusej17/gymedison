import Gym from "../models/gym.js";

// Crear
export const crearGym = async (req, res) => {
  try {
    const nuevo = new Gym(req.body);
    const guardado = await nuevo.save();
    res.status(201).json(guardado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar
export const obtenerGym = async (req, res) => {
  try {
    const datos = await Gym.find();
    res.json(datos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener uno
export const obtenerGymPorId = async (req, res) => {
  try {
    const dato = await Gym.findById(req.params.id);
    res.json(dato);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar
export const actualizarGym = async (req, res) => {
  try {
    const actualizado = await Gym.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(actualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar
export const eliminarGym = async (req, res) => {
  try {
    await Gym.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Registro eliminado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};