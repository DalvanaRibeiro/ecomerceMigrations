import { Entity, PrimaryGeneratedColumn, Column, OneToMany, BeforeInsert, BeforeUpdate } from "typeorm";
import { Pedido } from "./Pedido";

@Entity("clientes")
export class Cliente {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 120 })
  nome!: string;

  @Column({ type: "varchar", length: 160, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 15, unique: true })
  telefone!: string;

  @Column({ type: "varchar", length: 255 })
  senha!: string;

  @OneToMany(() => Pedido, (pedido) => pedido.cliente)
  pedidos!: Pedido[];

  // ✅ Hook: roda antes de INSERT e UPDATE
  @BeforeInsert()
  @BeforeUpdate()
  normalizarEmail() {
    if (this.email) this.email = this.email.trim().toLowerCase();

    
  }
}