
import { Emprestimo } from "../models/Emprestimo";
import { EmprestimoService } from "../services/EmprestimoService";

export class EmprestimoController {

    private service: EmprestimoService;

    constructor() {
        this.service = new EmprestimoService();
    }

    // Registrar empréstimo
    async criar(
        livro_id: number,
        cliente_id: number
    ): Promise<Emprestimo> {
        return await this.service.criar(
            livro_id,
            cliente_id
        );
    }

    // Listar todos os empréstimos
    async listarTodos(): Promise<Emprestimo[]> {
        return await this.service.listarTodos();
    }

    // Buscar empréstimo pelo ID
    async buscarPorId(id: number): Promise<Emprestimo | null> {
        return await this.service.buscarPorId(id);
    }

    // Listar empréstimos ativos
    async listarAtivos(): Promise<Emprestimo[]> {
        return await this.service.listarAtivos();
    }

    // Registrar devolução
    async registrarDevolucao(id: number): Promise<Emprestimo | null> {
        return await this.service.registrarDevolucao(id);
    }
}
