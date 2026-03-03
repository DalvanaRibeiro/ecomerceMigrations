import { AppDataSource } from "../database/data-source";
import { Produto } from "../entities/Produto";
import { CriarProdutoDTO } from "../dtos/produto/CriarProdutoDTO";
import { AtualizarProdutoDTO } from "../dtos/produto/AtualizarProdutoDTO";
import { HttpError } from "../utils/errors";

export class ProdutoService {
  private repo = AppDataSource.getRepository(Produto);

  async listar() {
    return this.repo.find({ order: { id: "DESC" } });
  }

  async buscarPorId(id: number) {
    if (!id || id <= 0) throw new HttpError(400, "ID inválido.");
    const produto = await this.repo.findOne({ where: { id } });
    if (!produto) throw new HttpError(404, "Produto não encontrado.");
    return produto;
  }

  async criar(dto: CriarProdutoDTO) {
    if (!dto.sku || dto.sku.trim().length < 3) throw new HttpError(400, "SKU inválido.");
    if (!dto.nome || dto.nome.trim().length < 2) throw new HttpError(400, "Nome inválido.");
    if (dto.preco === undefined || Number(dto.preco) <= 0) throw new HttpError(400, "Preço inválido.");

    if (await this.repo.findOne({ where: { sku: dto.sku } })) throw new HttpError(409, "SKU já cadastrado.");

    const produto = this.repo.create({
      sku: dto.sku,
      nome: dto.nome,
      preco: dto.preco,
      ativo: dto.ativo ?? true,
    });

    return this.repo.save(produto);
  }

  async atualizar(id: number, dto: AtualizarProdutoDTO) {
    const produto = await this.buscarPorId(id);

    if (dto.nome !== undefined) {
      if (dto.nome.trim().length < 2) throw new HttpError(400, "Nome inválido.");
      produto.nome = dto.nome;
    }

    if (dto.preco !== undefined) {
      if (Number(dto.preco) <= 0) throw new HttpError(400, "Preço inválido.");
      produto.preco = dto.preco;
    }

    if (dto.ativo !== undefined) {
      produto.ativo = dto.ativo;
    }

    return this.repo.save(produto);
  }

  async remover(id: number) {
    const produto = await this.buscarPorId(id);
    await this.repo.remove(produto);
    return { mensagem: "Produto removido com sucesso." };
  }
}
