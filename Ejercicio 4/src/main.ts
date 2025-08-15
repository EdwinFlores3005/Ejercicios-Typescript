class Cuenta{
    private nombre:string = ""
    private cantidad:number = 0
    private cuenta: CuentaType = "ahorro";
    private numero: number = 0

    ObtenerInfo(a: string, b:number, c:CuentaType, d:number){
        this.nombre = a
        this.cantidad = b
        this.cuenta = c
        this.numero = d

    }

    Depositar(a:number):void{
        if(a < 5)
            alert("La cantidad a depositar debe ser mayor a 5.")
        if(a < 0)
            alert("La cantidad a ingresar debe ser real.")
        else {
            this.cantidad += a
            alert("Su deposito de " + a + " fue realizado exitosamente.")
        }
    }

    Retirar(a:number):void{
        if(a < 5)
            alert("No se puede retirar una cantidad menor a $5.")
        if(this.cantidad < 5)
            alert("Saldo insuficiente")
        else{
            this.cantidad -= a
            alert("Su retiro de " + a + " fue realizado exitosamente.")
        }
    }

    get mostrarDinero(){
        return this.cantidad
    }

    MostrarDatos(){
        const show = document.createElement("div")
        let container = document.getElementById('info-container')!

        show.innerHTML =
        `
        <p>Nombre: ${this.nombre}</p>
        <p>Tipo de cuenta: ${this.cuenta}</p>
        <p>Número de cuenta: ${this.numero}</p>
        <p>Cantidad: ${this.mostrarDinero}</p>
        `

        container.appendChild(show)
    }
}

let cuentabtn = document.getElementById('info-id')
type CuentaType = "ahorro" | "corriente";

cuentabtn?.addEventListener("click", () =>{

    const nombre = (document.getElementById('name-id') as HTMLInputElement).value
    const cantidad = Number((document.getElementById('cantidad-id') as HTMLInputElement).value)
    const numero = Number((document.getElementById('numero-cuenta-id') as HTMLInputElement).value)
    const cuenta = toCuentaType((document.querySelector('input[name="rate"]:checked') as HTMLInputElement).value)
    
    
    let miCuenta = new Cuenta()
    miCuenta.ObtenerInfo(nombre,cantidad,cuenta,numero)

    miCuenta.MostrarDatos()
})

function toCuentaType(value:string):CuentaType{
    if (value === "ahorro" || value === "corriente") {
    return value;
  }
  throw new Error(`Invalid cuenta type: ${value}`);
}