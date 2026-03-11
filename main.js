let counter = 0;

function updateImageByHour() {
    const now = new Date();
    const currentHour = now.getHours(); // 0–23 Javascript time will start at 0 cause homophobic

    const image = document.querySelector("#number");
    image.src = "assets/" + currentHour + ".png";

    console.log("Image updated to hour:", currentHour);
}


updateImageByHour();

// Check every minute instead of every second
setInterval(updateImageByHour, 60000);

let rightNow = new Date();
let currentHour = rightNow.getHours(); 

document.querySelector("#number").src = "assets/" + currentHour + ".png"; 

window.addEventListener("load", function() {

    setTimeout(function() {
        document.body.classList.add("time-triggered");
    }, 60000); // 1 minute

});
