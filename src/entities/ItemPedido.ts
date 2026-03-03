import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Pedido } from "./Pedido";
import { Produto } from "./Produto";

/**
 * ItemPedido é o "pivô" entre Pedido e Produto.
 * Aqui guardamos o precoUnitario congelado.
 */
@Entity("itens_pedido")
export class ItemPedido {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int" })
  quantidade!: number;

  // Congela o preço no momento da compra
  @Column("decimal", { precision: 10, scale: 2 })
  precoUnitario!: number;

  @ManyToOne(() => Pedido, (pedido) => pedido.itens, {
    nullable: false,
    onDelete: "CASCADE",
  })
  pedido!: Pedido;

  @ManyToOne(() => Produto, (produto) => produto.itensPedido, { nullable: false })
  produto!: Produto;
}

