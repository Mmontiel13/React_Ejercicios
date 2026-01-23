import type { GiphyRandomResponse } from '../data/giphy.response'
const API_KEY = '2Biqb5AvpcIOKawUBHhMS9WF3jMqwGID';

const myRequest = fetch(
    `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=&rating=g
`);

const createImgInsideDOM = (url:string) => {
    const imageELement = document.createElement('img');
    imageELement.src = url;
    document.body.append(imageELement)
}
myRequest
    .then( (response) => response.json())
    .then(({data}:GiphyRandomResponse) => {
        const imageUrl = data.images.original.url;
        createImgInsideDOM(imageUrl);
    })
    .catch( (err) => {
        console.error(err);
    })

