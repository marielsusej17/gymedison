import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

// 👇 CAMBIO: rutas de gym
import gymRoutes from "./src/routes/gym.routes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 👇 CAMBIO: endpoint correcto
app.use("/api/gym", gymRoutes);

// 👇 (opcional pero recomendado) mensaje raíz
app.get("/", (req, res) => {
  res.send("API Gym funcionando 🚀");
});

// Conexión a MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("🟢 Conectado a MongoDB Atlas"))
  .catch(err => console.error("❌ Error de conexión:", err));

// Puerto (mejor práctica)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor en puerto ${PORT}`);
});