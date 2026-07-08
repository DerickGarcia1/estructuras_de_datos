/**
 * estructuracion
 * 
 */

//spread operator (...)

function reset(primero: string, segundo: string, ...todosLosOtros: string[]) {
    console.log(todosLosOtros);
}

//reset('hola', 'mundo');
//reset('hola', 'mundo', 'soy', 'Juan', 'Perez',);

const persona = {nombre: 'Juan Perez', genero: 'H', edad: 18};

const direcciones = [
    {tipo: 'casa', ubicacion: 'Col. Bella Vista'},
    {tipo: 'trabajo', ubicacion: 'bo. progreso'},
]

const personaCompleto = {...persona, direcciones: [...direcciones]}

console.log(personaCompleto);
