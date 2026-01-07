let count = 0;

function increase(){
    count++;
    document.getElementById("ctr-data").innerHTML = count; /* goes inside html document */
}

function decrease(){
    if(count >= 1){
    count--;
    document.getElementById("ctr-data").innerHTML = count;
    }
    
}

