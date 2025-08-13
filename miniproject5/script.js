let timer;
let hours =0;
let minutes = 0;
let seconds = 0;
//let milliseconds = 0;
let isRunning = false;


function updateDisplay(){
    let displayHours = hours < 10 ? "0" + hours : hours;
    let displayMinutes = minutes < 10 ? "0" + minutes : minutes;
    let displaySeconds = seconds < 10? "0" + seconds : seconds;

    document.getElementById("display").textContent= `${displayHours}:${displayMinutes}:${displaySeconds}`
     
}

function startStopWatch(){
    if(!isRunning){
        isRunning = true;
        

        timer = setInterval(()=>{
             console.log("atul");
            seconds++;
            if(seconds === 60)
            {  
                seconds=0
                
                minutes++;
                if (minutes===60) {
                    minutes =0;
                    hours++;
                }
            }
            updateDisplay();
        }, 1000);


        updateDisplay();
    }
}

function stopStopWatch(){

    clearInterval(timer);
    isRunning =false;
}


function resetStopWatch(){

    clearInterval(timer);
    isRunning= false;
    seconds=0;
    hours=0;
    minutes=0;
    updateDisplay();

}

document.getElementById("start").addEventListener("click", startStopWatch);
document.getElementById("stop").addEventListener("click", stopStopWatch);
document.getElementById("reset").addEventListener("click", resetStopWatch);

updateDisplay();


function updateClock(){
    let time = new Date();
    let hours = time.getHours();
    let minutes = time.getMinutes();
    let seconds = time.getSeconds();

    let ampm =  hours>= 12 ? "PM": "AM" ;

    hours = hours%12 || 12;
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10? "0" + seconds : seconds;

    document.getElementById("time").textContent= `Time ${hours} :${minutes}: ${seconds} ${ampm} `

}

function startClock(){
    setInterval(updateClock, 1000);
    updateClock();

}

window.onload=startClock;