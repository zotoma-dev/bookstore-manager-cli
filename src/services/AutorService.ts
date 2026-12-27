
import { Autor } from "../models/Autor";
import { AutorRepository } from "../repositories/AutorRepository";

export class AutorService {

    private repository: AutorRepository;

    constructor() {
        this.repository = new AutorRepository();
    }

    // Cadastrar um autor
    async criar(
        nome: string,
        nacionalidade: string | null = null
    ): Promise<Autor> {

        if (!nome || nome.trim() === "") {
            throw new Error("O nome do autor é obrigatório.");
        }

        const nomeFormatado = nome.trim();

        const nacionalidadeFormatada = nacionalidade
            ? nacionalidade.trim()
            : null;

        const autor = new Autor(
            null,
            nomeFormatado,
            nacionalidadeFormatada
        );

        return await this.repository.criar(autor);
    }

    // Listar todos os autores
    async listarTodos(): Promise<Autor[]> {
        return await this.repository.listarTodos();
    }

    // Buscar autor pelo ID
    async buscarPorId(id: number): Promise<Autor | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do autor deve ser um número inteiro positivo.");
        }

        return await this.repository.buscarPorId(id);
    }

    // Atualizar autor
    async atualizar(
        id: number,
        nome: string,
        nacionalidade: string | null = null
    ): Promise<Autor | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do autor deve ser um número inteiro positivo.");
        }

        if (!nome || nome.trim() === "") {
            throw new Error("O nome do autor é obrigatório.");
        }

        const nomeFormatado = nome.trim();

        const nacionalidadeFormatada = nacionalidade
            ? nacionalidade.trim()
            : null;

        const autor = new Autor(
            id,
            nomeFormatado,
            nacionalidadeFormatada
        );

        return await this.repository.atualizar(autor);
    }

    // Excluir autor
    async excluir(id: number): Promise<boolean> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do autor deve ser um número inteiro positivo.");
        }

        return await this.repository.excluir(id);
    }
}
