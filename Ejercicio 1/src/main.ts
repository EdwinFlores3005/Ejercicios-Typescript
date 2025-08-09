class CabeceraPagina {
    private titulo: string = ""
    private color: string = ""
    private fuente: string = ""
    private alineacion: "left"|"center"|"right" = "left"

    obtenerPropiedades(titulo: string, color: string, fuente: string): void{
        this.titulo = titulo
        this.color = color
        this.fuente = fuente

    }

    definirAlineacion(alineacion: "left"|"center"|"right"): void {
        this.alineacion = alineacion
    }

    imprimir(): void{
        const encabezado = document.createElement("h1")
        encabezado.textContent = this.titulo
        encabezado.style.color = this.color
        encabezado.style.fontFamily = this.fuente
        encabezado.style.textAlign = this.alineacion

        document.body.appendChild(encabezado)
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const header = new CabeceraPagina()

    header.obtenerPropiedades("It finally worked", "green", "Arial")
    header.definirAlineacion("center")
    header.imprimir()
}
)

