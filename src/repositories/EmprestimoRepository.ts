
import { pool } from "../config/database";
import { Emprestimo, StatusEmprestimo } from "../models/Emprestimo";

export class EmprestimoRepository {

    // Converter registro do banco em objeto Emprestimo
    private converterRegistro(registro: any): Emprestimo {
        return new Emprestimo(
            registro.id,
            registro.livro_id,
            registro.cliente_id,
            String(registro.data_emprestimo).slice(0, 10),
            registro.data_devolucao
                ? String(registro.data_devolucao).slice(0, 10)
                : null,
            registro.status as StatusEmprestimo
        );
    }

    // Registrar um empréstimo
    async criar(
        livro_id: number,
        cliente_id: number
    ): Promise<Emprestimo> {
        const conexao = await pool.connect();

        try {
            await conexao.query("BEGIN");

            const livro = await conexao.query(
                `SELECT quantidade_disponivel
                 FROM livros
                 WHERE id = $1
                 FOR UPDATE`,
                [livro_id]
            );

            if (livro.rows.length === 0) {
                throw new Error("Livro não encontrado.");
            }

            if (livro.rows[0].quantidade_disponivel <= 0) {
                throw new Error("Não existem exemplares disponíveis.");
            }

            const cliente = await conexao.query(
                "SELECT id FROM clientes WHERE id = $1",
                [cliente_id]
            );

            if (cliente.rows.length === 0) {
                throw new Error("Cliente não encontrado.");
            }

            const resultado = await conexao.query(
                `INSERT INTO emprestimos (livro_id, cliente_id)
                 VALUES ($1, $2)
                 RETURNING *`,
                [livro_id, cliente_id]
            );

            await conexao.query(
                `UPDATE livros
                 SET quantidade_disponivel = quantidade_disponivel - 1
                 WHERE id = $1`,
                [livro_id]
            );

            await conexao.query("COMMIT");

            return this.converterRegistro(resultado.rows[0]);

        } catch (erro) {
            await conexao.query("ROLLBACK");
            throw erro;

        } finally {
            conexao.release();
        }
    }

    // Listar todos os empréstimos
    async listarTodos(): Promise<Emprestimo[]> {
        const resultado = await pool.query(
            "SELECT * FROM emprestimos ORDER BY id"
        );

        return resultado.rows.map(
            (registro) => this.converterRegistro(registro)
        );
    }

    // Buscar empréstimo pelo ID
    async buscarPorId(id: number): Promise<Emprestimo | null> {
        const resultado = await pool.query(
            "SELECT * FROM emprestimos WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return null;
        }

        return this.converterRegistro(resultado.rows[0]);
    }

    // Listar empréstimos ativos
    async listarAtivos(): Promise<Emprestimo[]> {
        const resultado = await pool.query(
            `SELECT * FROM emprestimos
             WHERE status = 'ATIVO'
             ORDER BY id`
        );

        return resultado.rows.map(
            (registro) => this.converterRegistro(registro)
        );
    }

    // Registrar devolução de um empréstimo
    async registrarDevolucao(id: number): Promise<Emprestimo | null> {
        const conexao = await pool.connect();

        try {
            await conexao.query("BEGIN");

            const emprestimo = await conexao.query(
                `SELECT * FROM emprestimos
                 WHERE id = $1
                 FOR UPDATE`,
                [id]
            );

            if (emprestimo.rows.length === 0) {
                await conexao.query("ROLLBACK");
                return null;
            }

            const registro = emprestimo.rows[0];

            if (registro.status === "DEVOLVIDO") {
                await conexao.query("ROLLBACK");
                return null;
            }

            await conexao.query(
                `UPDATE emprestimos
                 SET status = 'DEVOLVIDO',
                     data_devolucao = CURRENT_DATE
                 WHERE id = $1`,
                [id]
            );

            await conexao.query(
                `UPDATE livros
                 SET quantidade_disponivel = quantidade_disponivel + 1
                 WHERE id = $1`,
                [registro.livro_id]
            );

            const resultado = await conexao.query(
                "SELECT * FROM emprestimos WHERE id = $1",
                [id]
            );

            await conexao.query("COMMIT");

            return this.converterRegistro(resultado.rows[0]);

        } catch (erro) {
            await conexao.query("ROLLBACK");
            throw erro;

        } finally {
            conexao.release();
        }
    }
}
