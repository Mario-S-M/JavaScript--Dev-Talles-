
function saludar(nombre) {
    console.log(arguments)
    console.log('Hola ' + nombre);

    return [1,2,3,4,5];
}

const saludar2 = function(nombre){
    console.log('Hola ',nombre);
};


const saludarFlecha =()=>{
    console.log('Hola flecha');

}
const saludarFlecha2 =(nombre)=>{
    console.log('Hola ',nombre);

}

// const prueba = saludar('Mario', 40, true, 'Costa Rica');
// console.log({retornoDeSaludar:prueba})
// saludar2('Mario');

// saludarFlecha();
// saludarFlecha2('Eduardo');



function sumar (a,b){
    return a+b;
}

// const sumar2 = (a,b)=>{
//     return a+b
// }

const sumar2 = (a,b)=> a+b

// function getAleatorio (){
//     return Math.random()
// }

const getAleatorio2 = ()=> Math.random()


console.log(getAleatorio2());