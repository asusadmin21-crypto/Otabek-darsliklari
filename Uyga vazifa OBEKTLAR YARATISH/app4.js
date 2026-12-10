const kitoblar = [
    { id: 1, nomi: "O'tkan kunlar", muallifi: "Abdulla Qodiriy"},
    { id: 2, nomi: "Kecha va kunduz", muallifi: "Cho'lpon"},
    { id: 3, nomi: "Sariq devni minib", muallifi: "Xudoyberdi To'xtaboyev"},
]

const varoq = () => {
    const ul = document.getElementById("kitoblar")
    ul.innerHTML = null;
    kitoblar.forEach(kitob => {
        const li = document.createElement("li")
        li.textContent = `${kitob.nomi} - ${kitob.muallifi}`
        ul.appendChild(li)
    });
}
varoq();

const bos = () => {
    const nomi = document.getElementById("nomi");
    const muallif = document.getElementById("muallif");

    let yangiKitob = {
        id: kitoblar.length + 1,
        nomi: nomi.value,
        muallifi: muallif.value
    }
    kitoblar.push(yangiKitob);
    nomi.value = null;
    muallif.value = null;

    varoq();
}