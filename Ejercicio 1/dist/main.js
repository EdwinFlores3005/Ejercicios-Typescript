class CabeceraPagina {
    constructor() {
        this.titulo = "";
        this.color = "";
        this.fuente = "";
        this.alineacion = "left";
    }
    obtenerPropiedades(titulo, color, fuente) {
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
    }
    definirAlineacion(alineacion) {
        this.alineacion = alineacion;
    }
    imprimir() {
        const encabezado = document.createElement("h1");
        encabezado.textContent = this.titulo;
        encabezado.style.color = this.color;
        encabezado.style.fontFamily = this.fuente;
        encabezado.style.textAlign = this.alineacion;
        document.body.appendChild(encabezado);
    }
}
window.addEventListener("DOMContentLoaded", () => {
    const header = new CabeceraPagina();
    header.obtenerPropiedades("It finally worked", "green", "Arial");
    header.definirAlineacion("center");
    header.imprimir();
});
export {};
//# sourceMappingURL=main.js.map