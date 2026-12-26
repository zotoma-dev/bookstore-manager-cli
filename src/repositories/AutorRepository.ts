
import { pool } from "../config/database";
import { Autor } from "../models/Autor";

export class AutorRepository {

    // Cadastrar um autor
    async criar(autor: Autor): Promise<Autor> {
        const resultado = await pool.query(
            `INSERT INTO autores (nome, nacionalidade)
            VALUES ($1, $2)
             RETURNING *`,
            [autor.nome, autor.nacionalidade]
        );

        return new Autor(
            resultado.rows[0].id,
            resultado.rows[0].nome,
            resultado.rows[0].nacionalidade
        );
    }

    // Listar todos os autores
    async listarTodos(): Promise<Autor[]> {
        const resultado = await pool.query(
            "SELECT * FROM autores ORDER BY id"
        );

        return resultado.rows.map(
            (registro) => new Autor(
                registro.id,
                registro.nome,
                registro.nacionalidade
            )
        );
    }

    // Buscar autor pelo ID
    async buscarPorId(id: number): Promise<Autor | null> {
        const resultado = await pool.query(
            "SELECT * FROM autores WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        const registro = resultado.rows[0];

        return new Autor(
            registro.id,
            registro.nome,
            registro.nacionalidade
        );
    }

    // Atualizar autor
    async atualizar(autor: Autor): Promise<Autor | null> {
        if (autor.id === null) {
            return null;
        }

        const resultado = await pool.query(
            `UPDATE autores
                SET nome = $1, nacionalidade = $2
                WHERE id = $3
             RETURNING *`,
            [autor.nome, autor.nacionalidade, autor.id]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        const registro = resultado.rows[0];

        return new Autor(
            registro.id,
            registro.nome,
            registro.nacionalidade
        );
    }

    // Excluir autor
    async excluir(id: number): Promise<boolean> {
        const resultado = await pool.query(
            "DELETE FROM autores WHERE id = $1",
            [id]
        );

        return (resultado.rowCount ?? 0) > 0;
    }
}
