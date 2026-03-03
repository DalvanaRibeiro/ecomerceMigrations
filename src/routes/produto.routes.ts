import { Router } from "express";
import { ProdutoController } from "../controllers/ProdutoController";

const router = Router();
const c = new ProdutoController();

// CRUD de Produto
router.get("/", c.listar);
router.get("/:id", c.buscarPorId);
router.post("/", c.criar);
router.put("/:id", c.atualizar);
router.delete("/:id", c.remover);

export default router;
