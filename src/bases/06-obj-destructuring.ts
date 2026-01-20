const person = {
    name: 'Tony',
    age: 23,
    key: 'Ironman',
};

const { name: nombre, age: edad, key} = person;

// const name = person.name;
// const age = person.age;
// const key = person.key;

console.log({ nombre, edad, key });


interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({ key, name, age, rank }: Hero) => {

    return {
        keyname: key,
        user: {
            name,
            age,
        },
        rank: rank
    }
}

// const context = useContext(person);
const {keyname, rank, user: {name, age}} = useContext(person)
console.log({keyname, rank, name, age});

//Aca estamos desestructurando un objeto se puede desestructurar objetos anidados