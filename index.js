
document.getElementById("date").textContent = new Date().toLocaleDateString();

document.getElementById("time").textContent = new Date().toLocaleTimeString();


let count = 0;

document.getElementById("plus").onclick = function() {
    count ++;
    document.getElementById("num").textContent = count;
}


document.getElementById("minus").onclick = function() {
    count --;
    document.getElementById("num").textContent = count;
}

document.getElementById("reset").onclick = function() {
    count = 0;
    document.getElementById("num").textContent = count;
}


