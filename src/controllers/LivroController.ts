
import { Livro } from "../models/Livro";
import { LivroService } from "../services/LivroService";

export class LivroController {

    private service: LivroService;

    constructor() {
        this.service = new LivroService();
    }

    // Cadastrar livro
    async criar(
        titulo: string,
        ano: number | null,
        quantidade_total: number,
        autor_id: number
    ): Promise<Livro> {
        return await this.service.criar(
            titulo,
            ano,
            quantidade_total,
            autor_id
        );
    }

    // Listar livros
    async listarTodos(): Promise<Livro[]> {
        return await this.service.listarTodos();
    }

    // Buscar livro pelo ID
    async buscarPorId(id: number): Promise<Livro | null> {
        return await this.service.buscarPorId(id);
    }

    // Atualizar livro
    async atualizar(
        id: number,
        titulo: string,
        ano: number | null,
        quantidade_total: number,
        quantidade_disponivel: number,
        autor_id: number
    ): Promise<Livro | null> {
        return await this.service.atualizar(
            id,
            titulo,
            ano,
            quantidade_total,
            quantidade_disponivel,
            autor_id
        );
    }

    // Excluir livro
    async excluir(id: number): Promise<boolean> {
        return await this.service.excluir(id);
    }
}
