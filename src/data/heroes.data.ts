//Definimos como queremos que sean nuestros objetos
//El objeto mas alto
//Tampoco genera nada no crea objetos literales
export interface Hero {
    id: number;
    name: string;
    owner: Owner;
}
//Con type podemos poner los posibles valores que pueden tomar esos objetos (Muy util)
//Solo es una regla
// type Owner = 'DC' | 'Marvel'
//Enumeraciones (Crea un objeto)
//El problema con la enumeracion es que no son valores muy significativos por si mismos
export enum Owner {
    DC, //0
    Marvel //1
}

//Exportamos el modulo
export const heroes: Hero[] = [
  {
    id: 1,
    name: 'Batman',
    owner: Owner.DC,
  },
  {
    id: 2,
    name: 'Spiderman',
    owner: Owner.Marvel,
  },
  {
    id: 3,
    name: 'Superman',
    owner: Owner.DC,
  },
  {
    id: 4,
    name: 'Flash',
    owner: Owner.DC,
  },
  {
    id: 5,
    name: 'Wolverine',
    owner: Owner.Marvel,
  },
  {
    id: 6,
    name: 'Green Lantern',
    owner: Owner.DC,
  },
];
//Si sabemos que esta apuntando al arreglo Heroes
export default heroes;