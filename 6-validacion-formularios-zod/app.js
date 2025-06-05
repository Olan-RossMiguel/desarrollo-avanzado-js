import z from 'https://cdn.jsdelivr.net/npm/zod@3.25.11/+esm'



/* // Ejemplo 1

// 1. Crear el esquema de validacion

const nombreSchema = z.string()
const edadSchema = z.number()
const booleanSchema = z.boolean()


// 2. Pasar la info

const userEdad = 24

// 3. Validacion

const mensaje = edadSchema.parse(userEdad)
console.log(mensaje) */


// ----------------------------------------------------------

/* // Ejemplo basado en objetos

// 1. Crear el esquema de validacion

const userSchema = z.object({
    nombre : z.string(),
    email : z.string().email(),
    phone : z.number()
})


// 2. Pasar la info

const userData = {
    nombre : "Pepe",
    email : "pepe@correo.com",
    phone : 12345
}



// 3. Validacion

const mensaje = userSchema.safeParse(userData)
console.log(mensaje.error)
 */


/* // Arrays en Zod

// 1. Crear el esquema de validacion

const textArraySchema = z.array(z.string())

// 2. Pasar la info

textArraySchema.parse(["1", 2, "3"]) */


// Si se quisiera validar un array de objetos como ej. como
// un array de usuarios

// 1.









// const schema = z.object({

//     name: z.string().min(1, "El nombre es obligatorio"),

//     age: z.number().int().positive("La edad debe ser un número positivo"),

// });

// try {
//     schema.parse({ name: "Juan", age: 25 });
//     console.log("Datos válidos");
// } catch (error) {
//     console.error(error.errors);
// }


// ===========================================================================

// const userSchema = z.object({
//     name: z.string().min(1, "El nombre es obligatorio"),
//     email: z.string().email("Correo electrónico inválido"),
//     age: z.number().int().positive("La edad debe ser un número positivo"),
// });

// document.getElementById("userForm").addEventListener("submit", (event) => {
//     event.preventDefault();
//     const formData = {
//         name: document.getElementById("name").value,
//         email: document.getElementById("email").value,
//         age: Number(document.getElementById("age").value),
//     };

//     try {
//         userSchema.parse(formData);
//         alert("Formulario enviado correctamente");
//     } catch (error) {
//         alert(`Errores: ${error.errors.map(e => e.message).join(", ")}`);
//     }
// });