class Livro {
    constructor (public titulo: string, public autor: string) {}

    status: "disponivel" | "emprestado" = "disponivel";

    emprestar(): string {
        if (this.status === "disponivel") {
            this.status = "emprestado";
            return `Livro "${this.titulo}" foi emprestado.`;
            }else{
                return `Livro "${this.titulo}" está emprestado.`;

            }
        }

        devolver(): string {
            if (this.status ==="emprestado") {
                this.status = "disponivel";
                return `Livro "${this.titulo}" foi devolvido.`;
            }else{
                return `Livro "${this.titulo}" está disponivel`;
                }
            }
        }

class Biblioteca {
    constructor(public nome: string, public localizacao: string) {}

    livros: Livro [] = [];

    adicionarLivro(livro: Livro): void {
        this.livros.push(livro);
    }

    async emprestarLivro(titulo: string): Promise<string> {
        const livro = this.livros.find((l) => l.titulo === titulo);
        if (livro) {
            await new Promise(resolve => setTimeout(resolve, 400));
            return livro.emprestar();
        }
        return `Livro "${titulo}" não encontrado na biblioteca.`;
    }

    async devolverLivro(titulo: string): Promise<string> {
        const livro = this.livros.find((l) => l.titulo === titulo);
        if (livro) {
            await new Promise(resolve => setTimeout(resolve, 400));
            return livro.devolver();
        }
        return `Livro "${titulo}" não encontrado na biblioteca.` 
    }

}

async function main() {
    const biblioteca = new Biblioteca("Aponti", "Rua da Guia");
    biblioteca.adicionarLivro(new Livro( "O Alquimista", "Paulo Coelho"));
    biblioteca.adicionarLivro(new Livro("Marley & Eu", "John Grogan"));

    console.log(await biblioteca.emprestarLivro("O Alquimista"));
    console.log(await biblioteca.emprestarLivro("O Alquimista"));

    console.log(await biblioteca.devolverLivro("O Alquimista"));
    console.log(await biblioteca.devolverLivro("O Alquimista"));
}

main()