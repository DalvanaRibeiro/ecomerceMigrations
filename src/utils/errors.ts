/**
 * Erro HTTP com status code (400, 404, 409, etc.).
 * Usamos isso para padronizar as respostas de erro.
 */
export class HttpError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

/**
 * Converte unknown em mensagem segura, sem usar "any".
 */
export function getErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  return "Erro inesperado.";
}
