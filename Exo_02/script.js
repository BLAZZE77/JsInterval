let count = document.getElementById('countdown')


let nb = 5
function countdown() {
    if(number <= 0) {
          nb++

    }
    else {
         number = 'Go !'
    }

    count.textContent = `${number}`
}


const interval = setInterval(countdown, 1000)

setTimeout(function() {
    clearInterval(interval)
}, 6000)
