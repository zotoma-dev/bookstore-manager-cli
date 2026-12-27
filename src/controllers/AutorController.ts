
import { Autor } from "../models/Autor";
import { AutorService } from "../services/AutorService";

export class AutorController {

    private service: AutorService;

    constructor() {
        this.service = new AutorService();
    }

    // Cadastrar autor
    async criar(
        nome: string,
        nacionalidade: string | null = null
    ): Promise<Autor> {
        return await this.service.criar(nome, nacionalidade);
    }

    // Listar autores
    async listarTodos(): Promise<Autor[]> {
        return await this.service.listarTodos();
    }

    // Buscar autor pelo ID
    async buscarPorId(id: number): Promise<Autor | null> {
        return await this.service.buscarPorId(id);
    }

    // Atualizar autor
    async atualizar(
        id: number,
        nome: string,
        nacionalidade: string | null = null
    ): Promise<Autor | null> {
        return await this.service.atualizar(
            id,
            nome,
            nacionalidade
        );
    }

    // Excluir autor
    async excluir(id: number): Promise<boolean> {
        return await this.service.excluir(id);
    }
}
