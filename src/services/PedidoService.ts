import { AppDataSource } from "../database/data-source";
import { Pedido, StatusPedido } from "../entities/Pedido";
import { ItemPedido } from "../entities/ItemPedido";
import { Cliente } from "../entities/Cliente";
import { Produto } from "../entities/Produto";
import { CriarPedidoDTO } from "../dtos/pedido/CriarPedidoDTO";
import { AtualizarStatusPedidoDTO } from "../dtos/pedido/AtualizarStatusPedidoDTO";
import { HttpError } from "../utils/errors";

export class PedidoService {
  private pedidoRepo = AppDataSource.getRepository(Pedido);
  private clienteRepo = AppDataSource.getRepository(Cliente);
  private produtoRepo = AppDataSource.getRepository(Produto);

  async listarCompleto() {
    return this.pedidoRepo.find({
      relations: ["cliente", "itens", "itens.produto"],
      order: { id: "DESC" },
    });
  }

  async buscarPorIdCompleto(id: number) {
    if (!id || id <= 0) throw new HttpError(400, "ID inválido.");

    const pedido = await this.pedidoRepo.findOne({
      where: { id },
      relations: ["cliente", "itens", "itens.produto"],
    });

    if (!pedido) throw new HttpError(404, "Pedido não encontrado.");
    return pedido;
  }

  async criar(dto: CriarPedidoDTO) {
    if (!dto.clienteId || dto.clienteId <= 0) throw new HttpError(400, "clienteId inválido.");
    if (!dto.itens || dto.itens.length === 0) throw new HttpError(400, "Pedido precisa de pelo menos 1 item.");

    const cliente = await this.clienteRepo.findOne({ where: { id: dto.clienteId } });
    if (!cliente) throw new HttpError(404, "Cliente não encontrado.");

    // Cria pedido (status padrão = pendente)
    const pedido = this.pedidoRepo.create({ cliente, itens: [] });

    // Monta itens e congela o precoUnitario
    for (const it of dto.itens) {
      if (!it.produtoId || it.produtoId <= 0) throw new HttpError(400, "produtoId inválido.");
      if (!it.quantidade || it.quantidade <= 0) throw new HttpError(400, "quantidade inválida.");

      const produto = await this.produtoRepo.findOne({ where: { id: it.produtoId } });
      if (!produto) throw new HttpError(404, `Produto ${it.produtoId} não encontrado.`);
      if (!produto.ativo) throw new HttpError(400, `Produto "${produto.nome}" está inativo.`);

      const item = new ItemPedido();
      item.produto = produto;
      item.quantidade = it.quantidade;
      item.precoUnitario = Number(produto.preco); // congela preço do momento

      pedido.itens.push(item);
    }

    const salvo = await this.pedidoRepo.save(pedido);
    return this.buscarPorIdCompleto(salvo.id);
  }

  async atualizarStatus(id: number, dto: AtualizarStatusPedidoDTO) {
    const pedido = await this.pedidoRepo.findOne({ where: { id } });
    if (!pedido) throw new HttpError(404, "Pedido não encontrado.");

    // Regras reais de transição de status
    const permitido: Record<StatusPedido, StatusPedido[]> = {
      pendente: [StatusPedido.PAGO, StatusPedido.CANCELADO],
      pago: [StatusPedido.ENVIADO, StatusPedido.CANCELADO],
      enviado: [StatusPedido.ENTREGUE],
      entregue: [],
      cancelado: [],
    };

    if (!permitido[pedido.status].includes(dto.status)) {
      throw new HttpError(400, `Transição inválida: ${pedido.status} -> ${dto.status}`);
    }

    pedido.status = dto.status;
    await this.pedidoRepo.save(pedido);

    return this.buscarPorIdCompleto(id);
  }

  async remover(id: number) {
    const pedido = await this.pedidoRepo.findOne({ where: { id } });
    if (!pedido) throw new HttpError(404, "Pedido não encontrado.");

    // Itens são apagados pelo onDelete: CASCADE
    await this.pedidoRepo.remove(pedido);
    return { mensagem: "Pedido removido com sucesso." };
  }
}
