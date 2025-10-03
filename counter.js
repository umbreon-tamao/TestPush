const reducebt = document.getElementById("reducebt") 
const reducebt10 = document.getElementById("reducebt10") 
const incbt10 = document.getElementById("incbt10") 
const reset = document.getElementById("reset") 
const incbt = document.getElementById("incbt") 
const countLabel = document.getElementById("countLabel")

let count = 0;

reducebt.onclick = function(){
    count--;
    countLabel.textContent = count;
}

incbt.onclick = function(){
    count++;
    countLabel.textContent = count;
}

reset.onclick = function(){
    count=0;
    countLabel.textContent = count;
}

reducebt10.onclick = function(){
    count-= 10;
    countLabel.textContent = count;
}

incbt10.onclick = function(){
    count+= 10;
    countLabel.textContent = count;
}
