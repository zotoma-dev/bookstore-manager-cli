
import { pool } from "../config/database";
import { Livro } from "../models/Livro";

export class LivroRepository {

    // Cadastrar um livro
    async criar(livro: Livro): Promise<Livro> {
        const resultado = await pool.query(
            `INSERT INTO livros (
                titulo,
                ano,
                quantidade_total,
                quantidade_disponivel,
                autor_id
            )
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                livro.titulo,
                livro.ano,
                livro.quantidade_total,
                livro.quantidade_disponivel,
                livro.autor_id
            ]
        );

        const registro = resultado.rows[0];

        return new Livro(
            registro.id,
            registro.titulo,
            registro.ano,
            registro.quantidade_total,
            registro.quantidade_disponivel,
            registro.autor_id
        );
    }

    // Listar todos os livros
    async listarTodos(): Promise<Livro[]> {
        const resultado = await pool.query(
            "SELECT * FROM livros ORDER BY id"
        );

        return resultado.rows.map(
            (registro) => new Livro(
                registro.id,
                registro.titulo,
                registro.ano,
                registro.quantidade_total,
                registro.quantidade_disponivel,
                registro.autor_id
            )
        );
    }

    // Buscar livro pelo ID
    async buscarPorId(id: number): Promise<Livro | null> {
        const resultado = await pool.query(
            "SELECT * FROM livros WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        const registro = resultado.rows[0];

        return new Livro(
            registro.id,
            registro.titulo,
            registro.ano,
            registro.quantidade_total,
            registro.quantidade_disponivel,
            registro.autor_id
        );
    }

    // Atualizar um livro
    async atualizar(livro: Livro): Promise<Livro | null> {
        if (livro.id === null) {
            return null;
        }

        const resultado = await pool.query(
            `UPDATE livros
            SET titulo = $1,
                ano = $2,
                quantidade_total = $3,
                quantidade_disponivel = $4,
                autor_id = $5
            WHERE id = $6
             RETURNING *`,
            [
                livro.titulo,
                livro.ano,
                livro.quantidade_total,
                livro.quantidade_disponivel,
                livro.autor_id,
                livro.id
            ]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        const registro = resultado.rows[0];

        return new Livro(
            registro.id,
            registro.titulo,
            registro.ano,
            registro.quantidade_total,
            registro.quantidade_disponivel,
            registro.autor_id
        );
    }

    // Excluir um livro
    async excluir(id: number): Promise<boolean> {
        const resultado = await pool.query(
            "DELETE FROM livros WHERE id = $1",
            [id]
        );

        return (resultado.rowCount ?? 0) > 0;
    }
}
