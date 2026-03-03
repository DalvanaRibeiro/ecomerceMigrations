import { Request, Response } from "express";
import { PedidoService } from "../services/PedidoService";
import { HttpError, getErrorMessage } from "../utils/errors";

export class PedidoController {
  private service = new PedidoService();

  listar = async (_req: Request, res: Response) => {
    const data = await this.service.listarCompleto();
    return res.json(data);
  };

  buscarPorId = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const data = await this.service.buscarPorIdCompleto(id);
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

  atualizarStatus = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const data = await this.service.atualizarStatus(id, req.body);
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
