import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1772567211038 implements MigrationInterface {
    name = 'Migration1772567211038'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`clientes\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nome\` varchar(120) NOT NULL, \`email\` varchar(160) NOT NULL, \`telefone\` varchar(15) NOT NULL, \`senha\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_3cd5652ab34ca1a0a2c7a25531\` (\`email\`), UNIQUE INDEX \`IDX_dd191c183fd43638cf41163ae2\` (\`telefone\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`pedidos\` (\`id\` int NOT NULL AUTO_INCREMENT, \`status\` enum ('pendente', 'pago', 'enviado', 'entregue', 'cancelado') NOT NULL DEFAULT 'pendente', \`total\` decimal(10,2) NOT NULL DEFAULT '0.00', \`criadoEm\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`atualizadoEm\` timestamp(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), \`clienteId\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`itens_pedido\` (\`id\` int NOT NULL AUTO_INCREMENT, \`quantidade\` int NOT NULL, \`precoUnitario\` decimal(10,2) NOT NULL, \`pedidoId\` int NOT NULL, \`produtoId\` int NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`produtos\` (\`id\` int NOT NULL AUTO_INCREMENT, \`sku\` varchar(50) NOT NULL, \`nome\` varchar(150) NOT NULL, \`preco\` decimal(10,2) NOT NULL, \`ativo\` tinyint NOT NULL DEFAULT 1, UNIQUE INDEX \`IDX_db3b880c8fe2b20926cd40b9c0\` (\`sku\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`pedidos\` ADD CONSTRAINT \`FK_485346a40b61bb8ae3a98f5400c\` FOREIGN KEY (\`clienteId\`) REFERENCES \`clientes\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`itens_pedido\` ADD CONSTRAINT \`FK_ab2b96858c45196d22cce672215\` FOREIGN KEY (\`pedidoId\`) REFERENCES \`pedidos\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`itens_pedido\` ADD CONSTRAINT \`FK_496c47b9befb817d2595f65a901\` FOREIGN KEY (\`produtoId\`) REFERENCES \`produtos\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`itens_pedido\` DROP FOREIGN KEY \`FK_496c47b9befb817d2595f65a901\``);
        await queryRunner.query(`ALTER TABLE \`itens_pedido\` DROP FOREIGN KEY \`FK_ab2b96858c45196d22cce672215\``);
        await queryRunner.query(`ALTER TABLE \`pedidos\` DROP FOREIGN KEY \`FK_485346a40b61bb8ae3a98f5400c\``);
        await queryRunner.query(`DROP INDEX \`IDX_db3b880c8fe2b20926cd40b9c0\` ON \`produtos\``);
        await queryRunner.query(`DROP TABLE \`produtos\``);
        await queryRunner.query(`DROP TABLE \`itens_pedido\``);
        await queryRunner.query(`DROP TABLE \`pedidos\``);
        await queryRunner.query(`DROP INDEX \`IDX_dd191c183fd43638cf41163ae2\` ON \`clientes\``);
        await queryRunner.query(`DROP INDEX \`IDX_3cd5652ab34ca1a0a2c7a25531\` ON \`clientes\``);
        await queryRunner.query(`DROP TABLE \`clientes\``);
    }

}
