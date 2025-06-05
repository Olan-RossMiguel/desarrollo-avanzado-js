//ejemplo basico de callback

// function saludar(nombre, callback) {
//     console.log(`Hola, ${nombre}!`);
//     callback();
// }

// function despedirse() {
//     console.log('Adios!');
// }

// saludar('María', despedirse);


// Funcion que opera dos numeros (sin callback)

// const calcular = (num1, num2, tipoCalculo) => {
//     if(tipoCalculo === "suma"){
//         return num1 + num2
//     } else if (tipoCalculo === "multiplicacion"){
//             return num1 * num2
//     }
// }

// console.log( calcular(3,2, "multiplicacion") )

// Funcion que opera dos numeros (con callback)

// const sumar = (a,b) =>{
//     return a+b
// }
// const multi = (a,b) =>{
//     return a*b
// }
// const mensaje = (a,b) =>{
//     console.log(`Tus numeros son: ${a} y ${b}`)
// }
// const calcular = (num1,num2, callback) =>{
//     return callback(num1,num2)
// }

// console.log( calcular(2, 3, mensaje) )

function tarea(ms, mensaje){
    return new Promise( (resolve, reject) => {
        setTimeout( () => {
            console.log(mensaje)
            resolve()
        }, ms )
    } )
}
tarea(1000, "Primera tarea completada")
.then( () => tarea(1000, "Segunda tarea completada") )
.then( () => tarea(1000, "Tercera tarea completada") )


