
let ekran = document.getElementById("display");

let birinchiSon = "";
let amal = "";
let yangiSon = true;

function raqam(son) {

    if (yangiSon) {
        ekran.value = son;
        yangiSon = false;
    } else {
        ekran.value += son;
    }

}

function tanlash(belgi) {

    birinchiSon = Number(ekran.value);
    amal = belgi;
    yangiSon = true;

}

function hisobla() {

    let ikkinchiSon = Number(ekran.value);
    let natija;

    if (amal === "+") {
        natija = birinchiSon + ikkinchiSon;
    }

    else if (amal === "-") {
        natija = birinchiSon - ikkinchiSon;
    }

    else if (amal === "*") {
        natija = birinchiSon * ikkinchiSon;
    }

    else if (amal === "/") {
        natija = ikkinchiSon === 0
            ? "Xato"
            : birinchiSon / ikkinchiSon;
    }

    ekran.value = natija;
    yangiSon = true;

}

function tozalash() {

    ekran.value = "0";
    birinchiSon = "";
    amal = "";
    yangiSon = true;

}

function foiz() {

    ekran.value = Number(ekran.value) / 100;
    yangiSon = true;

}

function vergul() {

    if (yangiSon) {
        ekran.value = "0.";
        yangiSon = false;
    } else if (!ekran.value.includes(".")) {
        ekran.value += ".";
    }

}
