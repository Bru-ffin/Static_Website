const https = require('https');
let paragraph = document.createElement('p')
btn = document.querySelector("#nasaData")
function getNasaData(); {
    https.get('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY', (resp) => {
        let data = '';

        // A chunk of data has been received.
        resp.on('data', (chunk) => {
            data += chunk;
        });

        // The whole response has been received. Print out the result.
        resp.on('end', () => {
            return JSON.parse(data).explanation
        });

    }).on("error", (err) => {
        console.log("Error: " + err.message);
    });
};
btn.onclick = function () {
    paragraph.innerText = `${getNasaData()}`
    document.body.appendChild(paragraph)
}
