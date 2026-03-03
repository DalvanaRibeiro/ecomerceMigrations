import express from "express";
import clienteRoutes from "./routes/cliente.routes";
import produtoRoutes from "./routes/produto.routes";
import pedidoRoutes from "./routes/pedido.routes";

/**
 * app.ts = configura o Express (middlewares + rotas).
 * server.ts = inicializa banco e sobe o servidor.
 */
export const app = express();

// Permite ler JSON no body (POST/PUT/PATCH)
app.use(express.json());

app.use("/clientes", clienteRoutes);
app.use("/produtos", produtoRoutes);
app.use("/pedidos", pedidoRoutes);
