const blinkDiv = document.getElementById('blink')

let blinker = true;

setInterval(() => {
    if (blinker) {
       blinkDiv.textContent = " ";
    }else{
        blinkDiv.textContent = "BLINKER";
    }
    blinker = !blinker
}, 500);


