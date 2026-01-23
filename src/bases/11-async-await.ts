import type { GiphyRandomResponse } from '../data/giphy.response'
const API_KEY = '2Biqb5AvpcIOKawUBHhMS9WF3jMqwGID';



const createImgInsideDOM = (url:string) => {
    const imageELement = document.createElement('img');
    imageELement.src = url;
    document.body.append(imageELement)
}

const getRandomGifUrl = async() => {
    
    const response = await fetch(
        `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g
    `);

    const {data} = (await response.json()) as GiphyRandomResponse;
    
    return data.images.original.url;
}

// getRandomGifUrl().then((url) => createImgInsideDOM(url));
//Optimizado
getRandomGifUrl().then(createImgInsideDOM);
