class Cancion {
    constructor() {
        this.titulo = "";
        this.genero = "";
        this.autor = "";
    }
    OtenerPropiedades(a, b) {
        this.titulo = a;
        this.genero = b;
    }
    get mostrarAutor() {
        return this.autor;
    }
    set asignarAutor(a) {
        this.autor = a;
    }
    MostrarCancion() {
        const show = document.createElement("div");
        let container = document.getElementById('contenedor');
        show.innerHTML = `
        <p>Nombre: ${this.titulo}</p>
        <p>Género: ${this.genero}</p>
        <p>Autor: ${this.mostrarAutor}</p>
        `;
        container.appendChild(show);
    }
}
const Mostrar = document.getElementById('cancion-btn');
Mostrar.addEventListener("click", () => {
    const titulo = document.getElementById('titulo-i').value;
    const genero = document.getElementById('genero-i').value;
    const autor = document.getElementById('autor-i').value;
    let mySOng = new Cancion();
    mySOng.OtenerPropiedades(titulo, genero);
    mySOng.asignarAutor = autor;
    mySOng.MostrarCancion();
});
export {};
//# sourceMappingURL=main.js.map