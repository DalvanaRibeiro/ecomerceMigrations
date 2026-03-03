import { Router } from "express";
import { ClienteController } from "../controllers/ClienteController";

const router = Router();
const c = new ClienteController();

// CRUD de Cliente
router.get("/", c.listar);
router.get("/:id", c.buscarPorId);
router.post("/", c.criar);
router.put("/:id", c.atualizar);
router.delete("/:id", c.remover);

export default router;
