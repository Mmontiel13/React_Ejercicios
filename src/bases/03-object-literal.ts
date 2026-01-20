interface Person {
    firstName: String;
    lastName: string;
    age: number;
    address?: Address;
}

interface Address {
    postalCode: string;
    city: string; 
}

const ironman: Person = {
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        postalCode: '90123',
        city: 'New York',
    },
}; 

const spiderman: Person ={
    firstName: 'Peter',
    lastName: 'Parker',
    age: 22
}

const wolverine: Person ={
    firstName: 'Wolverine',
    lastName: 'X',
    age: 50
}
console.log(ironman);

// const spiderman = {...ironman};//Rompe solo la primer estructura
// const spiderman = structuredClone(ironman);//Permite clonar el objeto a fondo
// spiderman.firstName = 'Peter';
// spiderman.lastName = 'Parker';
// spiderman.age = 22;
// spiderman.address.city = 'San José';

// console.log(ironman, spiderman);
