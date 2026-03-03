import { AppDataSource } from "../database/data-source";
import { Cliente } from "../entities/Cliente";
import { CriarClienteDTO } from "../dtos/cliente/CriarClienteDTO";
import { AtualizarClienteDTO } from "../dtos/cliente/AtualizarClienteDTO";
import { HttpError } from "../utils/errors";

export class ClienteService {
  private repo = AppDataSource.getRepository(Cliente);

  async listar() {
    return this.repo.find({ order: { id: "DESC" } });
  }

  async buscarPorId(id: number) {
    if (!id || id <= 0) throw new HttpError(400, "ID inválido.");
    const cliente = await this.repo.findOne({ where: { id } });
    if (!cliente) throw new HttpError(404, "Cliente não encontrado.");
    return cliente;
  }

  async criar(dto: CriarClienteDTO) {
    // Validações simples (didáticas)
    if (!dto.nome || dto.nome.trim().length < 2) throw new HttpError(400, "Nome inválido.");
    if (!dto.email || !dto.email.includes("@")) throw new HttpError(400, "Email inválido.");
    if (!dto.telefone || dto.telefone.length > 15) throw new HttpError(400, "Telefone inválido (máx 15).");
    if (!dto.senha || dto.senha.length < 6) throw new HttpError(400, "Senha fraca (mínimo 6).");

    // Unicidade amigável (para retornar 409 com mensagem clara)
    if (await this.repo.findOne({ where: { email: dto.email } })) throw new HttpError(409, "Email já cadastrado.");
    if (await this.repo.findOne({ where: { telefone: dto.telefone } })) throw new HttpError(409, "Telefone já cadastrado.");

    const cliente = this.repo.create(dto);
    return this.repo.save(cliente);
  }

  async atualizar(id: number, dto: AtualizarClienteDTO) {
    const cliente = await this.buscarPorId(id);

    if (dto.nome !== undefined) {
      if (dto.nome.trim().length < 2) throw new HttpError(400, "Nome inválido.");
      cliente.nome = dto.nome;
    }

    if (dto.telefone !== undefined) {
      if (dto.telefone.length > 15) throw new HttpError(400, "Telefone inválido (máx 15).");

      // Evita duplicar telefone de outro cliente
      const existente = await this.repo.findOne({ where: { telefone: dto.telefone } });
      if (existente && existente.id !== id) throw new HttpError(409, "Telefone já cadastrado.");

      cliente.telefone = dto.telefone;
    }

    if (dto.senha !== undefined) {
      if (dto.senha.length < 6) throw new HttpError(400, "Senha fraca (mínimo 6).");
      cliente.senha = dto.senha;
    }

    return this.repo.save(cliente);
  }

  async remover(id: number) {
    const cliente = await this.buscarPorId(id);
    await this.repo.remove(cliente);
    return { mensagem: "Cliente removido com sucesso." };
  }
}
