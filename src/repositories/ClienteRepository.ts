
import { pool } from "../config/database";
import { Cliente } from "../models/Cliente";

export class ClienteRepository {

    // Cadastrar um cliente
    async criar(cliente: Cliente): Promise<Cliente> {
        const resultado = await pool.query(
            `INSERT INTO clientes (nome, email, telefone)
                VALUES ($1, $2, $3)
             RETURNING *`,
            [
                cliente.nome,
                cliente.email,
                cliente.telefone
            ]
        );

        const registro = resultado.rows[0];

        return new Cliente(
            registro.id,
            registro.nome,
            registro.email,
            registro.telefone
        );
    }

    // Listar todos os clientes
    async listarTodos(): Promise<Cliente[]> {
        const resultado = await pool.query(
            "SELECT * FROM clientes ORDER BY id"
        );

        return resultado.rows.map(
            (registro) => new Cliente(
                registro.id,
                registro.nome,
                registro.email,
                registro.telefone
            )
        );
    }

    // Buscar cliente pelo ID
    async buscarPorId(id: number): Promise<Cliente | null> {
        const resultado = await pool.query(
            "SELECT * FROM clientes WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        const registro = resultado.rows[0];

        return new Cliente(
            registro.id,
            registro.nome,
            registro.email,
            registro.telefone
        );
    }

    // Atualizar um cliente
    async atualizar(cliente: Cliente): Promise<Cliente | null> {
        if (cliente.id === null) {
            return null;
        }

        const resultado = await pool.query(
            `UPDATE clientes
             SET nome = $1,
                 email = $2,
                 telefone = $3
             WHERE id = $4
             RETURNING *`,
            [
                cliente.nome,
                cliente.email,
                cliente.telefone,
                cliente.id
            ]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        const registro = resultado.rows[0];

        return new Cliente(
            registro.id,
            registro.nome,
            registro.email,
            registro.telefone
        );
    }

    // Excluir um cliente
    async excluir(id: number): Promise<boolean> {
        const resultado = await pool.query(
            "DELETE FROM clientes WHERE id = $1",
            [id]
        );

        return (resultado.rowCount ?? 0) > 0;
    }
}
