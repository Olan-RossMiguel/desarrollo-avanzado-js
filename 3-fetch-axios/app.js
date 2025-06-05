// Fetch

// fetch('', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json'
//     },
//     body: JSON.stringify({ nombre: 'Juan', edad: 30 })
//   })
//     .then(response => response.json())
//     .then(data => console.log('Data enviada:', data))
//     .catch(error => console.error('Error:', error));
    


// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(respuesta => {
//         if (!respuesta.ok) {
//             throw new Error(`Error HTTP Status: ${respuesta.status}`)
//         }
//         return respuesta.json()
//     })
//     .then(data => console.log(data))
//     .catch(error => console.error("El error es: ", error))

// // DOFG CEO============================================

// fetch("https://dog.ceo/api/breeds/image/random")
//     .then(respuesta => {
//         if (!respuesta.ok) {
//             throw new Error(`Error HTTP Status: ${respuesta.status}`)
//         }
//         return respuesta.json()
//     })
//     .then(data => console.log(data))
//     .catch(error => console.error("El error es: ", error))

// // Rick and Morty==============================================

//     fetch("https://rickandmortyapi.com/api/character")
//     .then(respuesta => {
//         if (!respuesta.ok) {
//             throw new Error(`Error HTTP Status: ${respuesta.status}`)
//         }
//         return respuesta.json()
//     })
//     .then(data => console.log(data))
//     .catch(error => console.error("El error es: ", error))

//     // Por ejemplo, en la de Star wars yo la usé así:
// fetch("https://www.swapi.tech/api/people/10")
//   .then((res) => res.json())
//   .then((data) => console.log(data.result.properties.name))
//   .catch((err) => console.error(err));



// Fecth con async await

// async function mostrarDatos(params) {
//     try {
//         const respuesta =fetch ("https://jsonplaceholder.typicode.com/users")

//         if (!respuesta.ok) {
//              throw new Error(`Error HTTP Status: ${respuesta.status}`);
//              }

//         const data= await respuesta.json()
//         console.log(data)
//     } catch (error) {
//         console.error(`Hay un error en ${error}`)
//     }
// }

// mostrarDatos();




// SOLICITUD POST

// fetch("https://jsonplaceholder.typicode.com/users", {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//         nombre: "admin",
//         correo: "a@correo.com"
//     })
// })
// .then( respuesta => respuesta.json())
// .then(datos => console.log(datos))
// .catch()
// .finally()


// --------------------------------------------
// AXIOS
// --------------------------------------------

axios.get("https://jsonplaceholder.typicode.com/users")
.then({
    
})