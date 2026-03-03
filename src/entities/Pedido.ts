import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  BeforeInsert,
  BeforeUpdate,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";
import { Cliente } from "./Cliente";
import { ItemPedido } from "./ItemPedido";

/**
 * Status padronizado para evitar erros de digitação.
 */
export enum StatusPedido {
  PENDENTE = "pendente",
  PAGO = "pago",
  ENVIADO = "enviado",
  ENTREGUE = "entregue",
  CANCELADO = "cancelado",
}

@Entity("pedidos")
export class Pedido {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "enum",
    enum: StatusPedido,
    default: StatusPedido.PENDENTE,
  })
  status!: StatusPedido;

  /**
   * Total do pedido (soma de quantidade * precoUnitario).
   * Guardar o total no banco é útil para relatórios e histórico.
   */
  @Column("decimal", { precision: 10, scale: 2, default: 0 })
  total!: number;

  // Auditoria automática (datas)
  @CreateDateColumn({ type: "timestamp" })
  criadoEm!: Date;

  @UpdateDateColumn({ type: "timestamp" })
  atualizadoEm!: Date;

  // Muitos pedidos pertencem a 1 cliente
  @ManyToOne(() => Cliente, (cliente) => cliente.pedidos, { nullable: false })
  cliente!: Cliente;

  /**
   * 1 pedido tem vários itens.
   * cascade:true (aula) = ao salvar o pedido, salva os itens juntos.
   */
  @OneToMany(() => ItemPedido, (item) => item.pedido, { cascade: true })
  itens!: ItemPedido[];

  // =========================================================
  // HOOKS (TypeORM)
  // =========================================================

  /**
   * Antes de inserir:
   * - garante status padrão se vier vazio
   * - calcula o total se já houver itens carregados
   */
  @BeforeInsert()
  antesDeInserir() {
    if (!this.status) {
      this.status = StatusPedido.PENDENTE;
    }
    this.recalcularTotalSePossivel();
  }

  /**
   * Antes de atualizar:
   * - recalcula total se itens estiverem carregados no objeto
   *
   * Observação: se você atualizar só o status (sem carregar itens),
   * esse hook não mexe no total — e isso é OK.
   */
  @BeforeUpdate()
  antesDeAtualizar() {
    this.recalcularTotalSePossivel();
  }

  /**
   * Método interno: recalcula total apenas se itens existirem e estiverem no objeto.
   * Evita dar erro quando o update não carrega as relações.
   */
  private recalcularTotalSePossivel() {
    if (!this.itens || this.itens.length === 0) return;

    const soma = this.itens.reduce((acc, item) => {
      const qtd = Number(item.quantidade ?? 0);
      const preco = Number(item.precoUnitario ?? 0);
      return acc + qtd * preco;
    }, 0);

    // Guarda com 2 casas (por segurança)
    this.total = Number(soma.toFixed(2));
  }
}