
import { pool } from "./config/database";
import { EmprestimoRepository } from "./repositories/EmprestimoRepository";

async function testarEmprestimoRepository() {
    const repository = new EmprestimoRepository();

    try {
        // Buscar um livro e um cliente já cadastrados
        const livros = await pool.query(
            "SELECT id FROM livros ORDER BY id LIMIT 1"
        );

        const clientes = await pool.query(
            "SELECT id FROM clientes ORDER BY id LIMIT 1"
        );

        if (livros.rows.length === 0 || clientes.rows.length === 0) {
            throw new Error(
                "É necessário ter pelo menos um livro e um cliente cadastrados."
            );
        }

        const livroId = livros.rows[0].id;
        const clienteId = clientes.rows[0].id;

        // Registrar empréstimo
        const novoEmprestimo = await repository.criar(
            livroId,
            clienteId
        );

        console.log("Empréstimo cadastrado:", novoEmprestimo);

        // Listar todos os empréstimos
        console.log(
            "Todos os empréstimos:",
            await repository.listarTodos()
        );

        // Buscar empréstimo pelo ID
        console.log(
            "Empréstimo encontrado:",
            await repository.buscarPorId(novoEmprestimo.id!)
        );

        // Listar empréstimos ativos
        console.log(
            "Empréstimos ativos:",
            await repository.listarAtivos()
        );

        // Registrar devolução
        console.log(
            "Devolução registrada:",
            await repository.registrarDevolucao(novoEmprestimo.id!)
        );

    } catch (erro) {
        console.error("Erro ao testar EmprestimoRepository:", erro);
    } finally {
        await pool.end();
    }
}

testarEmprestimoRepository();
