
export class Cliente {
    constructor(
        public id: number | null,
        public nome: string,
        public email: string,
        public telefone: string | null = null
    ) {}
}
