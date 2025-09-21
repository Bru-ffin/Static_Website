//dark mode button
const baseurl = 'https://bruffin.net:4430/'
function themeMode() {
    const themeMode = document.getElementById("themeMode").innerHTML;
    const navBar = document.getElementById("navbar");
    const element = document.body;
    const themeButton = document.getElementById("themeButton");
    const navLinks = document.getElementsByClassName("nav-link");
    const darkNavLink = "nav-link dark-nav-link";
    //setting theme to light mode
    if (themeMode === "Light") {
        document.getElementById("themeMode").innerHTML = "Dark";
        element.classList.add("light-mode");
        navBar.classList.remove("bg-dark");
        navBar.classList.add("bg-light");
        themeButton.classList.replace("btn-outline-light", "btn-outline-dark");
        for (let i = 0; i < navLinks.length; i++) {
            navLinks[i].className = darkNavLink;
        }
    }
    //setting theme to dark mode
    else {
        document.getElementById("themeMode").innerHTML = "Light";
        element.classList.remove("light-mode");
        navBar.classList.remove("bg-light");
        navBar.classList.add("bg-dark");
        themeButton.classList.replace("btn-outline-dark", "btn-outline-light");
        for (let i = 0; i < navLinks.length; i++) {
            navLinks[i].className = "nav-link";
        }
    }
};
//toggleDarkness.onclick = darkMode;
//age automation for my "About Me" page 
function setAge() {
    const dob = new Date("12/16/2008");
    const today = new Date();
    var dif = (today - dob);
    var years = Math.floor(dif / 31536000000);
    document.getElementById("Age").innerHTML = years;
};
//automatically changing Oreo's age
function oreoAge() {
    const dob = new Date("6/12/2020");
    const today = new Date();
    var dif = (today - dob);
    var dogyears = Math.floor(dif / 31536000000);
    document.getElementById("Dog-age").innerHTML = dogyears;
};
function selectOption(option) {
    const allbuttons = document.querySelectorAll(`input[type="button"]`);
    allbuttons.forEach((button) => button.classList.remove('selected'));
    const clickedButton = document.querySelector(`input[type="button"][value="${option}"]`);
    clickedButton.classList.add('selected');
};
//Automatic Chess.com rating updater
function setBestRating() {
    fetch("https://api.chess.com/pub/player/bruffin/stats")
        .then(response => {
            if (!response.ok) {
                throw new Error("im not ok");
            }
            return response.json();
        })
        .then(data => {
            console.log("success!");
            document.getElementById("bestBlitz").innerHTML = data.chess_blitz.best.rating;
            document.getElementById("bestRapid").innerHTML = data.chess_rapid.best.rating;
        })
        .catch(error => {
            console.error("Error: ", error);
        })
};
//generates a online multiplayer Connect Four link
async function generateLink() {
    let response = await fetch("https://bruffin.net:4430/generatelink");
    if(!response.ok){
        throw new Error("im not ok");
    }
    //console.log(response)
    //return response
    data = await response.json();
    console.log(data);
    document.getElementById("generatedlink").innerHTML = data.gameLink;
}

function getURLStats(){
    let headers = new Headers();
    let link = document.getElementById("findLink").value;
    console.log(link);
    headers.append('Content-Type', 'application/json');
    headers.append('Accept', 'application/json');
    headers.append('Access-Control-Allow-Origin', 'https://bruffin.net:4430');
    headers.append('Access-Control-Allow-Credentials', 'true');
    headers.append('GET', 'POST', 'OPTIONS');
    fetch(`https://bruffin.net:4430/api/v1/geturlstats/`, { method: "POST",  body: JSON.stringify({ 
        link: link
    }), headers: headers
})

// .then(response => response.json())

// .then(json =>  {
//     console.log(json)
//     document.getElementById("fullURL").innerHTML = json.url;
//     document.getElementById("shortId").innerHTML = json.shortid;
//     document.getElementById("clicks").innerHTML = json.clickcount;
// })
.catch(error => {
    console.error("Error: ", error);
})
}

function setShortURL() {
    let headers = new Headers();
    let oglink = document.getElementById("link").value;
    console.log(oglink);
    headers.append('Content-Type', 'application/json');
    headers.append('Accept', 'application/json');
    headers.append('Access-Control-Allow-Origin', 'https://bruffin.net:4430');
    headers.append('Access-Control-Allow-Credentials', 'true');
    headers.append('GET', 'POST', 'OPTIONS');
    fetch("https://bruffin.net:4430/api/v1/shorturl", { method: "POST",  body: JSON.stringify({ 
        link: oglink
    }),  headers: headers
}) 
.then(response => response.json()) 
  
// Displaying results to console 
.then(json =>  {
            console.log(json)
            document.getElementById("shortURL").innerHTML = json.shortid;

        })
        .catch(error => {
            console.error("Error: ", error);
        })
};
//You can also do a POST with FETCH https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch