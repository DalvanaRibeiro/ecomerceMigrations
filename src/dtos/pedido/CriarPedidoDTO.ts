export interface CriarPedidoDTO {
  clienteId: number;
  itens: Array<{
    produtoId: number;
    quantidade: number;
  }>;
}
