let sec =
document.querySelector("#seconds");

let time =
document.querySelector("#time");

let ampm = document.querySelector("#ampm")
let day = document.querySelector("#date");

setInterval(
function(){

    let now =
    new Date();

    let hour =
    now.getHours();

    let min =
    now.getMinutes();

    let second =
    now.getSeconds();

    if(hour >= 12)
    {
        ampm.textContent = "PM"
    }
    else
    {
        ampm.textContent = "AM"
    }

    sec.textContent =
    second;

    time.textContent =
    hour + ":" + min;

    day.textContent =
    now.toDateString();


},
1000);