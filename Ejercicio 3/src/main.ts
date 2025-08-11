class Cancion {
    private titulo: string = ""
    private genero: string = ""
    private autor: string = ""
    
    OtenerPropiedades(a:string, b:string):void{
        this.titulo = a
        this.genero = b
    }

    get mostrarAutor(){
        return this.autor
    }

    set asignarAutor(a:string){
        this.autor = a
    }

    MostrarCancion():void{
        const show = document.createElement("div")
        let container = document.getElementById('contenedor')!
        show.innerHTML =`
        <p>Nombre: ${this.titulo}</p>
        <p>Género: ${this.genero}</p>
        <p>Autor: ${this.mostrarAutor}</p>
        `

        container.appendChild(show)
    }
}


const Mostrar = document.getElementById('cancion-btn')!

Mostrar.addEventListener("click", () => {
    const titulo:string = (document.getElementById('titulo-i') as HTMLInputElement).value
    const genero:string  = (document.getElementById('genero-i') as HTMLInputElement).value
    const autor:string  = (document.getElementById('autor-i') as HTMLInputElement).value
    let mySOng = new Cancion()
    mySOng.OtenerPropiedades(titulo, genero)
    mySOng.asignarAutor = autor
    mySOng.MostrarCancion()

})