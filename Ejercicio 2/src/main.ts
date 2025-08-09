class Calculadora {
    sumar(a: number, b: number): number {
        return a + b
    }

    restar(a: number, b: number): number{
        return a - b
    }

    multiplicar(a: number, b: number): number{
        return a * b
    }

    dividir(a:number, b:number): number{
        return a / b;
    }

    potencia(a: number, exponente: number):number{
        return Math.pow(a,exponente)
    }

    factorial(n: number): number {
    if (n < 0) throw new Error("No se puede calcular factorial de un número negativo");
    if (n == 0) return 1;
    return n * this.factorial(n - 1);
  }
}

let sumarbtn = document.getElementById('sumar')!
let restarbtn = document.getElementById('restar')!
let multiplicarbtn = document.getElementById('multiplicar')!
let dividirbtn = document.getElementById('dividir')!
let potenciabtn = document.getElementById('potencia')!
let factorialbtn = document.getElementById('factorial')!

function ShowResult(a:number, b:HTMLElement, c:string){ /*Esta funcion imprime la informacion*/

    const pElement = b.querySelector("." + c)!/* Busca por la clase c en el elemento p, si esta ya existe solo modifica el valor*/
    if (pElement){
        pElement.textContent = "El resultado es " + a
    }else{
        let result = document.createElement("p")
        result.textContent = "El resultado es " + a
        result.classList.add("col-3", "m-2", c)
        b.appendChild(result)
    }
    
}

sumarbtn.addEventListener("click", () => {
    const inputSum1 = document.getElementById('sumar-input-1') as HTMLInputElement
    const inputSum2 = document.getElementById('sumar-input-2') as HTMLInputElement

    if (inputSum1.value == "" || inputSum2.value == "") {
    alert("Por favor rellena los dos campos")
    return
    }else{
        const sum1:number = Number(inputSum1.value)
        const sum2:number = Number(inputSum2.value)
        let calculadora = new Calculadora()
        let result:number = calculadora.sumar(sum1, sum2)
         let container = document.getElementById('sumar-container')!
        ShowResult(result, container, "sumar-result")
    } 
})

restarbtn.addEventListener("click", () =>{ 
    const input1 = document.getElementById('restar-input-1') as HTMLInputElement
    const input2 = document.getElementById('restar-input-2') as HTMLInputElement

    if (input1.value == "" || input2.value == "") {
    alert("Por favor rellena los dos campos")
    return
    }else{
        const num1:number = Number(input1.value)
        const num2:number = Number(input2.value)
        let calculadora = new Calculadora()
        let result:number = calculadora.restar(num1, num2)
         let container = document.getElementById('restar-container')!
        ShowResult(result, container, "restar-result")
    } 
})

multiplicarbtn.addEventListener("click", () => {
    const input1 = document.getElementById('multi-input-1') as HTMLInputElement
    const input2 = document.getElementById('multi-input-2') as HTMLInputElement

    if (input1.value == "" || input2.value == "") {
    alert("Por favor rellena los dos campos")
    return
    }else{
        const num1:number = Number(input1.value)
        const num2:number = Number(input2.value)
        let calculadora = new Calculadora()
        let result:number = calculadora.multiplicar(num1, num2)
         let container = document.getElementById('multi-container')!
        ShowResult(result, container, "multi-result")
    } 
})

dividirbtn.addEventListener("click", ()=> {
    const input1 = document.getElementById('dividir-input-1') as HTMLInputElement
    const input2 = document.getElementById('dividir-input-2') as HTMLInputElement

    if (input1.value == "" || input2.value == "") {
    alert("Por favor rellena los dos campos")
    return
    }
    else{
        const num1:number = Number(input1.value)
        const num2:number = Number(input2.value)
        if(num2 == 0){
            alert("No se puede realizar la division por cero")
            return
        }else{
        let calculadora = new Calculadora()
        let result:number = calculadora.dividir(num1, num2)
        let container = document.getElementById('dividir-container')!
        ShowResult(result, container, "dividir-result")
        }
       
    } 
})

potenciabtn.addEventListener("click", ()=>{
    const input1 = document.getElementById('potencia-input-b') as HTMLInputElement
    const input2 = document.getElementById('potencia-input-p') as HTMLInputElement

    if (input1.value == "" || input2.value == "") {
    alert("Por favor rellena los dos campos")
    return
    }else{
        const num1:number = Number(input1.value)
        const num2:number = Number(input2.value)
        let calculadora = new Calculadora()
        let result:number = calculadora.potencia(num1, num2)
         let container = document.getElementById('pot-container')!
        ShowResult(result, container, "potencia-result")
    } 
})

factorialbtn.addEventListener("click", ()=>{
    const input1 = document.getElementById('factorial-input') as HTMLInputElement

    if (input1.value == "") {
    alert("Por favor rellena el campo")
    return
    }else{
        const num1:number = Number(input1.value)
        let calculadora = new Calculadora()
        let result:number = calculadora.factorial(num1)
         let container = document.getElementById('factorial-container')!
        ShowResult(result, container, "factorial-result")
    } 
})