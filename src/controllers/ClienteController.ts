
import { Cliente } from "../models/Cliente";
import { ClienteService } from "../services/ClienteService";

export class ClienteController {

    private service: ClienteService;

    constructor() {
        this.service = new ClienteService();
    }

    // Cadastrar cliente
    async criar(
        nome: string,
        email: string,
        telefone: string | null = null
    ): Promise<Cliente> {
        return await this.service.criar(
            nome,
            email,
            telefone
        );
    }

    // Listar clientes
    async listarTodos(): Promise<Cliente[]> {
        return await this.service.listarTodos();
    }

    // Buscar cliente pelo ID
    async buscarPorId(id: number): Promise<Cliente | null> {
        return await this.service.buscarPorId(id);
    }

    // Atualizar cliente
    async atualizar(
        id: number,
        nome: string,
        email: string,
        telefone: string | null = null
    ): Promise<Cliente | null> {
        return await this.service.atualizar(
            id,
            nome,
            email,
            telefone
        );
    }

    // Excluir cliente
    async excluir(id: number): Promise<boolean> {
        return await this.service.excluir(id);
    }
}
