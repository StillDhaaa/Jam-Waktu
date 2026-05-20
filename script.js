const time = document.getElementById("time");

const timeFunction = ()=>{
const now = new Date();
const hours = now.getHours();
const minutes = now.getMinutes();
const second = now.getSeconds();

console.log(`${hours} :  ${minutes} : ${second}`);
time.innerHTML=`${hours} :  ${minutes} : ${second}`


}

setInterval(() => {
    timeFunction()
    
}, 1000)();