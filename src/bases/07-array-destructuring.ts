const characterNames = ['Goku', 'Vegeta', 'Trunks'];

//Desestructurando un arreglo de nombres solo nos interesa la posicion 3 podemos omitirlo poniendo ,
// const [ p1, p2, p3 ] = characterNames;
const [, , trunks] = characterNames;

// console.log({ p1, p2, p3 });

console.log({ trunks });

const returnArrayFn = () => {
    return ['ABC', 123] as const;
}

const [letras, numeros] = returnArrayFn();

console.log(letras, numeros);

//Ejercicio
// Crear una funcion llamada useState
// Debe retornar un arreglo con dos Elementos
// 1 un String (el valor inicial)
// 2 Una funcion flecha anonima que reciba un string e imprima ese string en consola
const useState = (value: string) => {
    return [
        value,
        (anonima: string) => {
            console.log(anonima);
        },
    ] as const;
}

const [name, setName] = useState('Goku');
console.log(name);
setName('Vegeta');
