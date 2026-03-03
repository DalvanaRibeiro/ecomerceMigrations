import { Router } from "express";
import { PedidoController } from "../controllers/PedidoController";

const router = Router();
const c = new PedidoController();

// CRUD de Pedido + rota específica de status
router.get("/", c.listar);
router.get("/:id", c.buscarPorId);
router.post("/", c.criar);
router.patch("/:id/status", c.atualizarStatus);
router.delete("/:id", c.remover);

export default router;
