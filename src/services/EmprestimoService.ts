
import { Emprestimo } from "../models/Emprestimo";
import { EmprestimoRepository } from "../repositories/EmprestimoRepository";

export class EmprestimoService {

    private repository: EmprestimoRepository;

    constructor() {
        this.repository = new EmprestimoRepository();
    }

    // Registrar um empréstimo
    async criar(
        livro_id: number,
        cliente_id: number
    ): Promise<Emprestimo> {

        if (!Number.isInteger(livro_id) || livro_id <= 0) {
            throw new Error("O ID do livro deve ser um número inteiro positivo.");
        }

        if (!Number.isInteger(cliente_id) || cliente_id <= 0) {
            throw new Error("O ID do cliente deve ser um número inteiro positivo.");
        }

        return await this.repository.criar(livro_id, cliente_id);
    }

    // Listar todos os empréstimos
    async listarTodos(): Promise<Emprestimo[]> {
        return await this.repository.listarTodos();
    }

    // Buscar empréstimo pelo ID
    async buscarPorId(id: number): Promise<Emprestimo | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do empréstimo deve ser um número inteiro positivo.");
        }

        return await this.repository.buscarPorId(id);
    }

    // Listar empréstimos ativos
    async listarAtivos(): Promise<Emprestimo[]> {
        return await this.repository.listarAtivos();
    }

    // Registrar devolução
    async registrarDevolucao(id: number): Promise<Emprestimo | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do empréstimo deve ser um número inteiro positivo.");
        }

        return await this.repository.registrarDevolucao(id);
    }
}
