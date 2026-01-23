//Importar el objeto del la data Heroes
//Depende de como se esta exportando el objeto el como invocaremos ese objeto
//Podemos renombrar en caso de tener varios objetos con el mismo nombre
// import {heroes as MiListaHeroes} from "../data/heroes.data"
//O hacerla literal la importacion
// import MiListaHeroes from "../data/heroes.data"
import {heroes, Hero, Owner} from "../data/heroes.data";

//Funcion de retornar los Heroes por ID
//                     Adelantamos que esta funcion regresara un objeto hero pero hay que exportarla interfas hero de igual manera
const getHeroById = (id: number): Hero|undefined => {
    
    const hero = heroes.find( (hero) => {
        return hero.id === id;
    })

    //Se vera mas adelante en el tema de promesas 
    //Prometimos devolver siempre un Hero pero aqui solventamos eso en caso de que pueda ser undefined
    // if (!hero){
    //     throw new Error(`No existe un heroe con el id ${id}`)
    // }

    return hero;
};

// console.log(getHeroById(1));

//Ejercicio getHeroesByOwner => Hero[]
//Filtrar Heroes por su propietario (Parametro Owner) usar owner de la enumeracion
//regresar el arreglo de
//Invocar la funcion importada en el main no en el archivo 08 si no colocar el log(getHeroesByOwner('Marve')) en el main

export const getHeroByOwner = (owner: Owner) => {

    const heroesByOwner = heroes.filter(
        hero => hero.owner == owner
    )

    return heroesByOwner;
}