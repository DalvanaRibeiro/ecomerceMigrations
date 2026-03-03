// Importa os tipos Request e Response do Express
// Request representa a requisição que chega do cliente
// Response representa a resposta que será enviada para o cliente
import { Request, Response } from "express"

// Importa o Service responsável pela regra de negócio
// O Controller NÃO acessa banco diretamente
// Ele delega essa responsabilidade para o Service
import { ClienteService } from "../services/ClienteService"

// Importa a classe de erro customizada (HttpError)
// e uma função utilitária para extrair mensagens de erro com segurança
import { HttpError, getErrorMessage } from "../utils/errors"

/**
 * Controller = camada HTTP (Request/Response)
 * 
 * Responsabilidade:
 * - Receber dados da requisição
 * - Chamar o Service
 * - Retornar JSON com status HTTP adequado
 * 
 * Ele NÃO contém regra de negócio
 * Ele NÃO acessa o banco
 */
export class ClienteController {

  // Instancia o Service
  // Essa classe será usada para executar as operações
  private service = new ClienteService()

  /**
   * LISTAR TODOS
   * Método GET /clientes
   */
  listar = async (_req: Request, res: Response) => {

    // Chama o service para buscar todos os clientes
    const data = await this.service.listar()

    // Retorna os dados em formato JSON
    // Status padrão: 200 OK
    return res.json(data)
  }

  /**
   * BUSCAR POR ID
   * Método GET /clientes/:id
   */
  buscarPorId = async (req: Request, res: Response) => {
    try {

      // Converte o id da URL (string) para número
      const id = Number(req.params.id)

      // Chama o service para buscar o cliente específico
      const data = await this.service.buscarPorId(id)

      // Retorna o cliente encontrado
      return res.json(data)

    } catch (err: unknown) {

      // Se for um erro controlado da aplicação (ex: 404)
      if (err instanceof HttpError)
        return res.status(err.statusCode).json({ erro: err.message })

      // Se for erro inesperado (ex: banco caiu)
      return res.status(500).json({ erro: getErrorMessage(err) })
    }
  }

  /**
   * CRIAR
   * Método POST /clientes
   */
  criar = async (req: Request, res: Response) => {
    try {

      // req.body contém os dados enviados no corpo da requisição
      const data = await this.service.criar(req.body)

      // 201 = Created (recurso criado com sucesso)
      return res.status(201).json(data)

    } catch (err: unknown) {

      if (err instanceof HttpError)
        return res.status(err.statusCode).json({ erro: err.message })

      return res.status(500).json({ erro: getErrorMessage(err) })
    }
  }

  /**
   * ATUALIZAR
   * Método PUT /clientes/:id
   */
  atualizar = async (req: Request, res: Response) => {
    try {

      // Pega o id da URL
      const id = Number(req.params.id)

      // Envia id + dados novos para o service
      const data = await this.service.atualizar(id, req.body)

      // Retorna o registro atualizado
      return res.json(data)

    } catch (err: unknown) {

      if (err instanceof HttpError)
        return res.status(err.statusCode).json({ erro: err.message })

      return res.status(500).json({ erro: getErrorMessage(err) })
    }
  }

  /**
   * REMOVER
   * Método DELETE /clientes/:id
   */
  remover = async (req: Request, res: Response) => {
    try {

      // Converte o id para número
      const id = Number(req.params.id)

      // Chama o service para remover o registro
      const data = await this.service.remover(id)

      // Retorna confirmação
      return res.json(data)

    } catch (err: unknown) {

      if (err instanceof HttpError)
        return res.status(err.statusCode).json({ erro: err.message })

      return res.status(500).json({ erro: getErrorMessage(err) })
    }
  }
}