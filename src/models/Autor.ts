
export class Autor {
    constructor(
        public id: number | null,
        public nome: string,
        public nacionalidade: string | null = null
    ) {}
}
