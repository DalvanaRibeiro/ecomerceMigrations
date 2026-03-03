import { Request, Response } from "express";
import { ProdutoService } from "../services/ProdutoService";
import { HttpError, getErrorMessage } from "../utils/errors";

export class ProdutoController {
  private service = new ProdutoService();

  listar = async (_req: Request, res: Response) => {
    const data = await this.service.listar();
    return res.json(data);
  };

  buscarPorId = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const data = await this.service.buscarPorId(id);
      return res.json(data);
    } catch (err: unknown) {
      if (err instanceof HttpError) return res.status(err.statusCode).json({ erro: err.message });
      return res.status(500).json({ erro: getErrorMessage(err) });
    }
  };

  criar = async (req: Request, res: Response) => {
    try {
      const data = await this.service.criar(req.body);
      return res.status(201).json(data);
    } catch (err: unknown) {
      if (err instanceof HttpError) return res.status(err.statusCode).json({ erro: err.message });
      return res.status(500).json({ erro: getErrorMessage(err) });
    }
  };

  atualizar = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const data = await this.service.atualizar(id, req.body);
      return res.json(data);
    } catch (err: unknown) {
      if (err instanceof HttpError) return res.status(err.statusCode).json({ erro: err.message });
      return res.status(500).json({ erro: getErrorMessage(err) });
    }
  };

  remover = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const data = await this.service.remover(id);
      return res.json(data);
    } catch (err: unknown) {
      if (err instanceof HttpError) return res.status(err.statusCode).json({ erro: err.message });
      return res.status(500).json({ erro: getErrorMessage(err) });
    }
  };
}
