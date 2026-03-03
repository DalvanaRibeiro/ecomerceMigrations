import { app } from "./app";
import { AppDataSource } from "./database/data-source";

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Banco conectado e tabelas sincronizadas");
    app.listen(3000, () => console.log("🚀 API rodando em http://localhost:3000"));
  })
  .catch((err: unknown) => {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("❌ Erro ao conectar no banco:", msg);
  });
