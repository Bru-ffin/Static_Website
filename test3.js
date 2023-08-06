// let fakeRequest = (url) => {
//     return new Promise((resolve, reject) => {
//         const delay = Math.floor(Math.random() * (4500)) + 500;
//         setTimeout(() => {
//             if (delay > 4000) {
//                 reject('Connection Timed Out.')
//             }
//             else {
//                 resolve(`Here is your fake data from ${url}`)
//             }
//         }, delay)
//     });
// }

// fakeRequest("oreo/baby")
//     .then((data) => {
//         console.log("Request Fulfilled.")
//         console.log(`Here is your data: ${data}`)
//     })
//     .catch(() => {
//         console.log("Request Rejected.")
//     });

// function delayedColorChange(color, delay) {
//     return new Promise((resolve, reject) => {
//         //chance = Math.random()
//         //if (chance > 0.5) {
//         setTimeout(() => {
//             document.body.style.backgroundColor = color
//             resolve();
//             //}, delay)
//         }, delay)
//         //else { reject("I don't wanna change the color! >:(") }
//     })
// }
// delayedColorChange("red", 2000)
//     .then(() => delayedColorChange("orange", 2000))
//     .then(() => delayedColorChange("yellow", 2000))
//     .then(() => delayedColorChange("green", 2000))
//     .then(() => delayedColorChange("blue", 2000))
//     .then(() => delayedColorChange("purple", 2000))
//     .catch((err) => {
//         console.log(err)
//     })
// const sing = async () => {
//     throw ("AHHHHHH!")
//     return "LA LA LA LA"
// };
// sing().then((data) => {
//     console.log("Promise Resolved With: ", data)
// })
//     .catch(err => {
//         console.log("Oh No, Promise Rejected!")
//     })

// const login = async (username, password) => {
//     if (!username || !password) throw "Missing Credentials!"
//     if (password === "corgifeetarecute") return "Welcome!"
//     throw "Invalid Password."
// };
// login("Bruffin", "corgifeetarecute")
//     .then(msg => {
//         console.log("Logged In!")
//         console.log(msg)
//     })
//     .catch(err => {
//         console.log("Error.")
//         console.log(err)
//     })

// async function rainbow() {
//     await delayedColorChange("red", 1000)
//     await delayedColorChange("orange", 1000)
//     await delayedColorChange("yellow", 1000)
//     await delayedColorChange("green", 1000)
//     await delayedColorChange("blue", 1000)
//     await delayedColorChange("indigo", 1000)
//     await delayedColorChange("violet", 1000)
//     return "All Done!"
// };
// async function printRainbow() {
//     await rainbow();
//     console.log("You've reached the Pot of Gold!");
// };

// async function makeTwoRequests() {
//     try {
//         let data1 = await fakeRequest('/page1')
//         console.log(data1)
//     }
//     catch (e) {
//         console.log("The Codebusters are here!")
//         console.log(`The error they're here to fix is: ${e}`)
//     };
// };
// fetch("https://swapi.dev/api/people/1/")
//     .then((res) => {
//         console.log("Resolved!", res);
//         return res.json();
//     })
//     .then((data) => {
//         console.log(data);
//         return fetch("https://swapi.dev/api/people/2/")
//     })
//     .then((res) => {
//         console.log("Resolved!(2)", res);
//         return res.json();
//     })
//     .then((data) => {
//         console.log(data);
//     })
//     .catch((e) => {
//         console.log("Error!", e)
//     });
// const loadStarWarsPeople = async () => {
//     try {
//         const res = await fetch("https://swapi.dev/api/people/1/")
//         const data = await res.json()
//         console.log(data)
//         const res2 = await fetch("https://swapi.dev/api/people/2/")
//         const data2 = await res2.json()
//         console.log(data2)
//     }
//     catch (e) {
//         console.log(e)
//     }

// }
// loadStarWarsPeople();
// const req = new XMLHttpRequest();
// req.onload = function () {
//     console.log("Success!")
//     const data = JSON.parse(this.responseText)
//     console.log(data.chess_blitz.best.rating)
//     document.getElementById("bestBlitz").innerHTML = data.chess_blitz.best.rating
// }
// req.onerror = function () {
//     console.log("Error!")
//     console.log(this)
// }
// req.open("GET", "https://api.chess.com/pub/player/bruffin/stats");
// req.send();
// axios.get("https://api.chess.com/pub/player/bruffin/stats")
//     .then(res => {
//         console.log("Response: ", res)
//     })
//     .catch((e) => {
//         console.log(e)
//     })
const getChessRating = async (id, ratingType) => {
    try {
        console.log(ratingType)
        const res = await axios.get(`https://api.chess.com/pub/player/${id}/stats`);
        let rating = ""
        if (ratingType === "chess_blitz") {
            rating = res.data.chess_blitz.best.rating
        }
        if (ratingType === "chess_rapid") {
            rating = res.data.chess_rapid.best.rating
        }
        if (ratingType === "chess_bullet") {
            rating = res.data.chess_bullet.best.rating
        }
        // const bestBlitz = document.getElementById("bestBlitz")
        // const playerId = document.getElementById("playerId")
        console.log(res.data.chess_blitz.best.rating);
        document.getElementById("bestBlitz").innerHTML = rating;
        document.getElementById("playerId").value = ""
        //document.getElementById("rtyp").value = ""
    }
    catch (e) {
        console.log(e)
    }
};

// const getChessRating = async (id, ratingType) => {
//     console.log(ratingType);
// };
let clickMe = document.getElementById("clickMe")
function tellUser() {
    alert("I HAVE BEEN SUMMONED!")
};
function humChose(option) {
    if (option === "rock") {
        console.log("You picked rock.")
    }
    if (option === "paper") {
        console.log("You picked paper.")
    }
    if (option === "scissors") {
        console.log("You picked scissors.")
    }
}