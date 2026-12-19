// Browser API
document.querySelector("h1").textContent = "Salam"
// Web API
fetch("https://dog.ceo/api/breeds/image/random")

//

fetch("https://apis.scrimba.com/bored/api/activity")
    .then(response => response.json())
    .then(data => console.log(data))