import { Router } from "express";
import {
  crearGym,
  obtenerGym,
  obtenerGymPorId,
  actualizarGym,
  eliminarGym
} from "../controllers/gym.controllers.js"; 

const router = Router();

router.post("/", crearGym);
router.get("/", obtenerGym);
router.get("/:id", obtenerGymPorId);
router.put("/:id", actualizarGym);
router.delete("/:id", eliminarGym);

export default router;