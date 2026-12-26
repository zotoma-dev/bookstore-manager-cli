
export class Livro {
    constructor(
        public id: number | null,
        public titulo: string,
        public ano: number | null,
        public quantidade_total: number,
        public quantidade_disponivel: number,
        public autor_id: number
    ) {}
}