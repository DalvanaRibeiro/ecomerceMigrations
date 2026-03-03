import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BeforeInsert, BeforeUpdate } from "typeorm";
import { ItemPedido } from "./ItemPedido";

@Entity("produtos")
export class Produto {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 50, unique: true })
  sku!: string;

  @Column({ type: "varchar", length: 150 })
  nome!: string;

  @Column("decimal", { precision: 10, scale: 2 })
  preco!: number;

  @Column({ type: "boolean", default: true })
  ativo!: boolean;

  @OneToMany(() => ItemPedido, (item) => item.produto)
  itensPedido!: ItemPedido[];

  @BeforeInsert()
  @BeforeUpdate()
  normalizarSku() {
    if (this.sku) this.sku = this.sku.trim().toUpperCase();
  }
}