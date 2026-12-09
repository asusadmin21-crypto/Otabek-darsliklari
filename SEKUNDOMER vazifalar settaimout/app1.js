let son = 10;
let int;
const sanoq = document.getElementById("sanoq");

console.log(son);

int = setInterval(() => {
    son--;
    console.log(son);

    sanoq.textContent = son;

    if (son <= 3) {
        sanoq.style.color = "red";
    }

    if (son === 0) {
        clearInterval(int);
        sanoq.textContent = "🚀 Start!";
        sanoq.style.color = "black";
    }
}, 1000);