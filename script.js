// STOPWATCH
let swTime = 0;
let swInterval;

function startWatch(){
if(swInterval) return;

swInterval = setInterval(()=>{
swTime+=10

let ms = swTime % 1000
let sec = Math.floor(swTime/1000)%60
let min = Math.floor(swTime/60000)%60
let hr = Math.floor(swTime/3600000)

document.getElementById("stopwatch").innerText =
pad(hr)+":"+pad(min)+":"+pad(sec)+":"+pad(Math.floor(ms/10))

},10)
}

function pauseWatch(){
clearInterval(swInterval)
swInterval=null
}

function resetWatch(){
pauseWatch()
swTime=0
document.getElementById("stopwatch").innerText="00:00:00:00"
document.getElementById("laps").innerHTML=""
}

function lap(){
let li=document.createElement("li")
li.innerText=document.getElementById("stopwatch").innerText
document.getElementById("laps").appendChild(li)
}

function pad(n){
return n.toString().padStart(2,'0')
}


// TIMER
let timer;
let totalSeconds=0;

function startTimer(){

let h=document.getElementById("hours").value||0
let m=document.getElementById("minutes").value||0
let s=document.getElementById("seconds").value||0

if(totalSeconds===0)
totalSeconds = h*3600 + m*60 + Number(s)

if(totalSeconds<=0){
alert("Enter valid time")
return
}

timer=setInterval(()=>{

totalSeconds--

let hr=Math.floor(totalSeconds/3600)
let min=Math.floor((totalSeconds%3600)/60)
let sec=totalSeconds%60

document.getElementById("timerDisplay").innerText=
pad(hr)+":"+pad(min)+":"+pad(sec)

if(totalSeconds<=0){
clearInterval(timer)
alert("⏰ Time Up!")
}

},1000)

}

function pauseTimer(){
clearInterval(timer)
}

function resetTimer(){
clearInterval(timer)
totalSeconds=0
document.getElementById("timerDisplay").innerText="00:00:00"
}
