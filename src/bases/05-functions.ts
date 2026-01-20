function greet( name: string):string{
    return `Hola ${name}`;
}
//Misma funcion pero con funcion flecha o puntero
//NO permite reasignar el valor
const greet2 = (name: string):string => {
    return `Hola ${name}`;
};

//funcion flecha simplificada 
//si la funcion SOLO regresa algo se puede saltar eso ademas de que el tipo ya lo infiere typeScript
const greet3 = (name: string) => `Hola ${name}`;

const message = greet('GOku');
const message2 = greet2('Vegeta');
console.log(message, message2);


interface User {
    uid: string;
    username:string;
}

function getUser(){
    return {
        uid: '2313',
        username: 'TIlin',
    };
}
//Diferencias principales el const y el ; ademas de la sintaxis comun de la funcion puntero
const getUser2 = () => {
    return {
        uid: '1231',
        username: 'Tilin2',
    };
};

//Return impicito estamos regresando un objeto encerramos el corchete por que vamos a pasar el objeto
const getUser3 = () => ({
        uid: '1231',
        username: 'Tilin2', 
    });

const user = getUser();
const user2 = getUser2();
console.log(user, user2);

const myNumbers: number[] = [1,2,3,4,5];

// myNumbers.forEach(function (value) {
//     console.log({value});
// })
 
// myNumbers.forEach( (value) => {
//     console.log({value});
// })

myNumbers.forEach(console.log);