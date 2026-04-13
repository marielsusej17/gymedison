import mongoose from "mongoose";

const gymSchema = new mongoose.Schema({
  nombre_completo: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  fecha_inscripcion: {
    type: Date,
    default: Date.now
  },
  edad: Number,
  tipo_membresia: String,
  estado_cuenta: String,
  objetivos: [String],
  medidas_corporales: {
    peso: Number,
    altura: Number,
    porcentaje_grasa: Number
  },
  ultima_asistencia: Date
}, {
  timestamps: true
});

export default mongoose.model("Gym", gymSchema);