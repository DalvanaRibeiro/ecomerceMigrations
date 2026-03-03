/**
 * DTO = formato dos dados que entram na API (camada HTTP).
 * Não é a entidade do banco.
 */
export interface CriarClienteDTO {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
}
