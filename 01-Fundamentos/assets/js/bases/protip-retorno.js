const createPerson = (nombre, apellido)=> ({nombre,apellido});


const persona = createPerson ('Mario', 'Sanchez');
// console.log({persona});

function imrpimeArgumentos (){
    console.log(arguments);
}

const imprimeArgumentos2=( edad, ...args )=>{
    // console.log( {edad, ...args} )
    return args;
}

const [casado, vivo, nombre, saludo] = imprimeArgumentos2(10,true,false,'Mario','Hola');

// console.log({ casado, vivo, nombre, saludo })

// const {apellido:nuevoApellido} = createPerson('Mario', 'Sanchez');

// console.log({nuevoApellido})

const tony = {
    nombre: 'Tony Stark',
    codeName: 'Ironman',
    vivo: false,
    edad: 40,
    trajes: ['Mark I', 'Mark V', 'Hulkbuster'],
};

// const imprimePropiedades =(personaje)=>{
//     console.log('nombre: ',personaje.nombre);
//     console.log('codeName: ',personaje.codeName);
//     console.log('vivo: ',personaje.vivo);
//     console.log('edad: ',personaje.edad);
//     console.log('trajes: ',personaje.trajes);
// }

const imprimePropiedades = ({nombre, codeName, vivo, edad=15, trajes}) => {
    console.log('nombre', nombre) 
    console.log('codeName', codeName) 
    console.log('vivo', vivo) 
    console.log('edad', edad) 
    console.log('trajes', trajes)
}

imprimePropiedades(tony);