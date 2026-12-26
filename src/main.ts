import { pool } from "./config/database";

async function testarConexao() {
    try {
        const resultado = await pool.query("SELECT NOW()");

        console.log("Conectado ao PostgreSQL!");
        console.log(resultado.rows[0]);

    } catch (erro) {
        console.error("Erro na conexão:", erro);

    } finally {
        await pool.end();
    }
}

testarConexao();