let libros = [
    {
        titulo: "La sombra del viento",
        autor: "Carlos Ruiz Zafón",
        genero: "Misterio",
        disponible: true
    },
    {
        titulo: "Orgullo y prejuicio",
        autor: "Jane Austen",
        genero: "Romance",
        disponible: false
    },
    {
        titulo: "Dune",
        autor: "Frank Herbert",
        genero: "Ciencia ficción",
        disponible: true
    },
    {
        titulo: "El nombre del viento",
        autor: "Patrick Rothfuss",
        genero: "Fantasía",
        disponible: false
    },
    {
        titulo: "Los hombres me explican cosas",
        autor: "Rebecca Solnit",
        genero: "Ensayo",
        disponible: true
    }
];


function leerLibros(callback) {
    setTimeout(() => {
        callback(null, libros);
    }, 1000);
    
}

// Simula agregar un libro (Instrucción 4 - escritura)
function guardarLibro(libroNuevo, callback) {
    setTimeout(() => {
        libros.push(libroNuevo);
        callback(null, "Libro agregado correctamente");
    }, 1000);
}

// Simula actualizar disponibilidad (disponible o prestado)
function actualizarDisponibilidad(titulo, disponible, callback) {
    setTimeout(() => {
        const libro = libros.find(l => l.titulo === titulo);
        if (libro) {
            libro.disponible = disponible;
            callback(null, `Disponibilidad actualizada para "${titulo}"`);
        } else {
            callback("Libro no encontrado");
        }
    }, 1000);
}

