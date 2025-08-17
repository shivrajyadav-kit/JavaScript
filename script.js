let timer = null;
let seconds=0;
let minutes=0;
let hours=0;
let isRunning = false;


function updatedWatch() {

    const h = hours.toString().padStart(2,"0");
    const m = minutes.toString().padStart(2,"0");
    const s = seconds.toString().padStart(2,"0");

document.getElementById("timer").textContent = `${h}:${m}:${s}`;
}


function trackTime() {

    seconds++;

    if (seconds >= 60) {
        seconds = 0;
        minutes++;
    }

        if(minutes >= 60) {
            minutes = 0;
            hours++;
        }
        updatedWatch();
    }

    // satrt stopwatch
     function startStopWatch() {
        if(!isRunning) {
            timer = setInterval(trackTime,1000);
            isRunning = true;
        }
     }

     // stopwatch

     function stopStopWatch() {
        if (isRunning) {
        clearInterval(timer);
        isRunning = false;
     }
    }

  //  Reset stopwatch
     function resetStopWatch() {
        stopStopWatch();
        hours = 0;
        minutes = 0;
        seconds = 0;
        updatedWatch();
     }




     

//     const timeElement = document.getElementById("time");

//     const hours = now.getHours() % 24;
//     const minutes = now.getMinutes().toString().padStart(2,"0");
//     const seconds = now.getSeconds().toString().padStart(2,"0");



// timeElement.textContent = `${hours}:${minutes}:${seconds}`

// }

// intervalId=0;

// function startStopWatch() {
//     if (!intevalId) {
        
//         intevalId = setInterval(updatedWatch,1000);
//     }
// }
// function stopStopwatch() {
//     clearInterval(intrvalId);
//     intervalId = null;
// }
// function resetStopwatch() {
//     stopStopwatch();
//     seconds = minutes = hours = 0;
//     document.getElementById("time").textContent = "00:00:00";
// }



// //
// // clock counter ==

// // first step 
// // seconds =0
// // minutes=0;
// // hours=0;
// start =false;

// click flase true 

// while(start){

// if(seconds<60){
//     second update
//     setInterval(()=>{},1000)
// }


// if(seconds>=60 ){
//     seconds=0;
//     minutes+=1;
//     // rendeer id update 


// }

// if(minuts>=60){
//     minutes=0
//     hours+=1;
//     //render 
// }

// }

// start false;



