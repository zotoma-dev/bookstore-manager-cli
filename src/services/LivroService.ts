
import { Livro } from "../models/Livro";
import { LivroRepository } from "../repositories/LivroRepository";

export class LivroService {

    private repository: LivroRepository;

    constructor() {
        this.repository = new LivroRepository();
    }

    // Cadastrar um livro
    async criar(
        titulo: string,
        ano: number | null,
        quantidade_total: number,
        autor_id: number
    ): Promise<Livro> {

        if (!titulo || titulo.trim() === "") {
            throw new Error("O título do livro é obrigatório.");
        }

        if (
            ano !== null &&
            (!Number.isInteger(ano) || ano <= 0)
        ) {
            throw new Error("O ano deve ser um número inteiro positivo ou nulo.");
        }

        if (!Number.isInteger(quantidade_total) || quantidade_total < 0) {
            throw new Error("A quantidade total deve ser um número inteiro não negativo.");
        }

        if (!Number.isInteger(autor_id) || autor_id <= 0) {
            throw new Error("O ID do autor deve ser um número inteiro positivo.");
        }

        const livro = new Livro(
            null,
            titulo.trim(),
            ano,
            quantidade_total,
            quantidade_total,
            autor_id
        );

        return await this.repository.criar(livro);
    }

    // Listar todos os livros
    async listarTodos(): Promise<Livro[]> {
        return await this.repository.listarTodos();
    }

    // Buscar livro pelo ID
    async buscarPorId(id: number): Promise<Livro | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do livro deve ser um número inteiro positivo.");
        }

        return await this.repository.buscarPorId(id);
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

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do livro deve ser um número inteiro positivo.");
        }

        if (!titulo || titulo.trim() === "") {
            throw new Error("O título do livro é obrigatório.");
        }

        if (
            ano !== null &&
            (!Number.isInteger(ano) || ano <= 0)
        ) {
            throw new Error("O ano deve ser um número inteiro positivo ou nulo.");
        }

        if (!Number.isInteger(quantidade_total) || quantidade_total < 0) {
            throw new Error("A quantidade total deve ser um número inteiro não negativo.");
        }

        if (
            !Number.isInteger(quantidade_disponivel) ||
            quantidade_disponivel < 0 ||
            quantidade_disponivel > quantidade_total
        ) {
            throw new Error("A quantidade disponível deve estar entre zero e a quantidade total.");
        }

        if (!Number.isInteger(autor_id) || autor_id <= 0) {
            throw new Error("O ID do autor deve ser um número inteiro positivo.");
        }

        const livro = new Livro(
            id,
            titulo.trim(),
            ano,
            quantidade_total,
            quantidade_disponivel,
            autor_id
        );

        return await this.repository.atualizar(livro);
    }

    // Excluir livro
    async excluir(id: number): Promise<boolean> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do livro deve ser um número inteiro positivo.");
        }

        return await this.repository.excluir(id);
    }
}
