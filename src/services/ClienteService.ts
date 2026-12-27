
import { Cliente } from "../models/Cliente";
import { ClienteRepository } from "../repositories/ClienteRepository";

export class ClienteService {

    private repository: ClienteRepository;

    constructor() {
        this.repository = new ClienteRepository();
    }

    // Cadastrar um cliente
    async criar(
        nome: string,
        email: string,
        telefone: string | null = null
    ): Promise<Cliente> {

        if (!nome || nome.trim() === "") {
            throw new Error("O nome do cliente é obrigatório.");
        }

        if (!email || email.trim() === "") {
            throw new Error("O email do cliente é obrigatório.");
        }

        const nomeFormatado = nome.trim();
        const emailFormatado = email.trim().toLowerCase();

        const telefoneFormatado = telefone
            ? telefone.trim()
            : null;

        if (!emailFormatado.includes("@")) {
            throw new Error("Informe um email válido.");
        }

        const cliente = new Cliente(
            null,
            nomeFormatado,
            emailFormatado,
            telefoneFormatado
        );

        return await this.repository.criar(cliente);
    }

    // Listar todos os clientes
    async listarTodos(): Promise<Cliente[]> {
        return await this.repository.listarTodos();
    }

    // Buscar cliente pelo ID
    async buscarPorId(id: number): Promise<Cliente | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do cliente deve ser um número inteiro positivo.");
        }

        return await this.repository.buscarPorId(id);
    }

    // Atualizar cliente
    async atualizar(
        id: number,
        nome: string,
        email: string,
        telefone: string | null = null
    ): Promise<Cliente | null> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do cliente deve ser um número inteiro positivo.");
        }

        if (!nome || nome.trim() === "") {
            throw new Error("O nome do cliente é obrigatório.");
        }

        if (!email || email.trim() === "") {
            throw new Error("O email do cliente é obrigatório.");
        }

        const nomeFormatado = nome.trim();
        const emailFormatado = email.trim().toLowerCase();

        const telefoneFormatado = telefone
            ? telefone.trim()
            : null;

        if (!emailFormatado.includes("@")) {
            throw new Error("Informe um email válido.");
        }

        const cliente = new Cliente(
            id,
            nomeFormatado,
            emailFormatado,
            telefoneFormatado
        );

        return await this.repository.atualizar(cliente);
    }

    // Excluir cliente
    async excluir(id: number): Promise<boolean> {

        if (!Number.isInteger(id) || id <= 0) {
            throw new Error("O ID do cliente deve ser um número inteiro positivo.");
        }

        return await this.repository.excluir(id);
    }
}
