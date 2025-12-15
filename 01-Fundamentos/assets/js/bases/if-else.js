
let a = 10;

if (a >= 10) {
    console.log('A es mayor o igual a 10');
} else {
    console.log('A es menor a 10')
}

// console.log('Fin de programa')


const hoy = new Date();
let dia = hoy.getDate();

if (dia === 0) {
    console.log('Domingo');
} else if (dia === 1) {
    console.log('Lunes');
} else if (dia === 2) {
    console.log('Martes');
} else if (dia === 3) {
    console.log('Miercoles');
}


// Sin usar If Else o Switch, unicamente objetos
dia = 2; //0:domingo, 1:lunes ...

diasLetras = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

console.log(diasLetras[dia]||'Día no definido');

//imprimir el día de la semana.