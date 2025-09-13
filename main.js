let numero = 4;

let numero2 = "5";

let numero3 = 2;

let numero4 = "4";

let result = numero / numero3;

console.log(typeof(numero));

console.log(typeof(numero2));

console.log(result);

console.log(numero2);

//operadores de comparacion

// > >= , < <= , ==, ===, != , !==;

console.log(numero > numero3 );//mayor que

console.log(numero >= numero4 );//mayor o igual que

console.log(numero < numero3 );//menor que

console.log(numero <= numero3 );//menor o igual que

console.log(numero == numero4);//compara si son iguales

console.log(numero === numero4);//comparador estricto; compara valor y tipo de dato

console.log(numero != numero4 );

console.log(numero !== numero4);


 

//operadores logicos


 

//and &&, or || , !=

//and todas las condiciones deben ser verdaderas

//or al menos alguna debe ser verdadera


 

//condicionales

let edad = 9;

let saldo = 50;

let tarjeta = false;


 

if (edad !=18 ) {

    //concatenacion o unir variable con texto

    console.log("Eres menor de edad, no puedes entrar");//concatenacion normal

} else {

    console.log(`Soy mayor de edad,tengo ${edad} años y puedo salir`);//template string

    

    

}


 

//incrementadores y decrementadores


 

let numero6 = 1;

numero6++;

console.log(numero6);

numero6--;

console.log(numero6);



 

//La libreria MATH



 

numero = Math.floor(3.7)

console.log(numero);

numero = Math.ceil(3.7);

console.log(numero);


 

numero = Math.sqrt(36);

console.log(numero );

numero = Math.pow(3,5); // 3x3x3

console.log(numero );

let numeroAleatorio = Math.round(Math.random()* 30);

console.log(numeroAleatorio );


 

//orden de las operaciones matematicas

let resultado = 5+ (5+(3*6)/2)- 4 / 2


 

//bucles 

//bucle for



 

//factorial de un numero


 

//7x6x5xx4x3x2x1


 

// for(let i = 0; i < array.length; i++ ){

    //     console.log(i);

    // }

    

    

    

// console.log(`hola`);


 

// let factorial = parseInt(prompt("Ingresa un numero para convertir a factorial"))

// let total = 1;

// for(let i = 1; i <=factorial; i++){

//     total*=i;

//     console.log(total);

    

// }



 

//bucle while



 

// let i = 0;


 

// while(i <= 10){

//     console.log(`Imprimiendo la variable ${i}`);

//     i++;


 

// }



 

// let casado = true;


 

// while(casado){

//     console.log("Vives bueno");

//     casado=false;

// }



 

//metodos de array


 

//metodos que agregan 

// array.push(10);//agrega al final del array

// console.log(array );

// array.unshift(0)//agrega un elemento al inicio del array

//metodos que eliminan


 

// array.pop();//elimina al final del array

// array.shift()//elimina del inicio del array

// console.log(array);


 

// for(let i = 0; i < 10; i++){

    //     let numero = 0;

    //     numero = Math.round(Math.random()*20);

    //     array.push(numero)

    // }

    

    // console.log(array);

    

    //objetos

    //       0 1 2 3 4 5 6 7 8 este es el indice 

// let array = [1,2,3,4,5,6,7,8,9];


 

    const productos = [

        {nombre:"Laptop",precio:25000,marca:"Lenovo"},

        {nombre:"Desktop",precio:1500,marca:"Lenovo"},

        {nombre:"SmartPhone",precio:3000,marca:"Samsung"},

        {nombre:"SmartTv",precio:8500,marca:"Lg"},

]//este es un array de objetos



 

const producto = {nombre: "Celular",precio: 5000,marca: "Nokia"};

producto.precio = 7000;

producto.id = 1;

//console.log(producto);


 

Object.seal();//sella tambien el objeto pero solo permite modificar las propiedades

producto.marca = "Apple";

Object.freeze(producto);//el freeze congela el objeto y no permite modificarlo

producto.color = "Red";


 

//console.log(producto);


 

//funciones


 

//Hay dos formas de declarar funciones en JavaScript


 

//funciones declaradas y funciones expresion


 

saludo();

//console.log(nombre);variable no definida

//funcion declarada

function saludo(){

    console.log(`Hola mundo`);

    

}

//Esta es una funcion expresion

const saludo2 = function (){

    console.log(`Desde una funcion expresion`);

    

}

saludo2();


 

//funciones flecha en funciones expresion


 

const saludo3 = ()=>{

    console.log(`Desde una funcion flecha`);

    

}


 

//funcion autoejecutable o IFI


 

(()=>{

  console.log(`Desde una funcion flecha autoejecutable`);

})();