//Especificamos que resolvemos con un "Generico" en este caso el numero
const myPromise = new Promise<number>((resolve, reject) => {
    setTimeout(() => {
        // resolve(100);
        reject('Se perdio el amigo');
    }, 2000);//2 Segundos
})

myPromise
.then(myMoney => {
    console.log(`Tengo mi dinero ${myMoney}`);
})
.catch(reason => {
    console.warn(reason);
})
.finally(() => {
    console.log('Ni pdo jaja');
});
