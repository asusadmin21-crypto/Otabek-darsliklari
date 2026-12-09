const vaqt = document.getElementById("vaqt");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let daqiqa = 0;
let soniya = 0;
let int = null;

// Vaqtni "00:00" ko'rinishida chiqarish
function chiz() {
    let d = daqiqa < 10 ? "0" + daqiqa : daqiqa;
    let s = soniya < 10 ? "0" + soniya : soniya;
    vaqt.textContent = d + ":" + s;
}

// Start tugmasi
startBtn.onclick = () => {
    if (int !== null) return;

    int = setInterval(() => {
        soniya++;

        if (soniya === 60) {
            daqiqa++;
            soniya = 0;
        }

        chiz();
    }, 1000);
};

// Stop tugmasi
stopBtn.onclick = () => {
    clearInterval(int);
    int = null;
};

// Reset tugmasi
resetBtn.onclick = () => {
    clearInterval(int);
    int = null;
    daqiqa = 0;
    soniya = 0;
    chiz();
};