// let mashina = {
//     nomi: 'Gelik',
//     yili: 2026,
//     rangi: 'qora',
//     yurgani: '62828',
//         qismlari: {
//         nomi: 'ichi',
//         gildiragi: 'bars',
//         ruli: 'Malibu',
//         diska: 'Alyumini',
//         metali:'polat',
//         yoqilgi: 'Metan',
//         shaxobcha: 'Navbat bilan',
//     }
// }
// console.log(mashina.qismlari.shaxobcha);
// let nomzod = {}
//
// const saqla = () =>{
//     let ism = document.getElementById('ism').value;
//     let familiya = document.getElementById("familiya").value;
//     let yosh = document.getElementById("yosh").value;
//
//
//     nomzod.name =ism;
//     nomzod.familya = familiya;
//     nomzod.yosh = yosh;
//
//     document.getElementById('ism').value = null
//     document.getElementById("familiya").value = null;
//     document.getElementById("yosh").value = null;
//     console.log(nomzod)
// }
//
//
//
//
//
let talaba = {
    ismi: 'Azimjon',
    yoshim: '33',
    kurs: 'Frontent',
    kaspi: 'harbiy',
    kolleji: 'Feldisher',
    manzili: {
        shahar: 'Toshkent',
        tuman: 'Mirzo Ulugbek',
        bekat: 'TTZ 1-daxa',
        yashashManzili: 'TTZ-4 20/8 yashaydi',

    }
}
console.log(talaba)
talaba.yoshim = '30'
talaba.telefon = '+998954002007'
// delete talaba.manzili.tuman;
talaba.manzili.magazin = 'Inbazar'
console.log(talaba)
console.log(talaba.ismi + " " + talaba.manzili.shahar + " shaharda yashaydi ");

const bos = () => {
    const asosiy = document.getElementById('asosiy');
    const asosiy1 =document.getElementById('asosiy1');
    asosiy.textContent = 'Salom toshkent havo harorati -3'
    asosiy1.textContent = 'Salom Mirzo Ulugbek havo harorati -2'
    asosiy1.style.color = '#917a20'
    asosiy1.style.fontSize = '50px'
    asosiy1.style.fontWeight = 'bold'
    // asosiy.innerText = 'Salom Mirzo Ulugbek'
    asosiy.style.fontSize = '60px'
    asosiy1.style.textAlign = 'center'
}

const ari = () => {
    const admin = document.getElementById('admin');
    admin.textContent = 'Salom Administrator'
    admin.style.color = '#20912f'
    admin.style.fontSize = '50px'
    admin.style.fontWeight = 'bold'
    admin.style.textAlign = 'center'
}
const btn = document.getElementById('button');
btn.addEventListener('click', ari)

const bosish = () =>{
    const admin = document.getElementById('admin');
    admin.textContent = 'Salom Administratorlar'
    admin.style.color = '#d31e1e'
}
const btm = document.getElementById('button');
btm.addEventListener('click', bosish);

const tema = () => {
    const admin = document.getElementById('admin')
    admin.textContent = 'Salom Administratorlar yangi yilingiz bilan'
}
const bnv = document.getElementById('button')
bnv.addEventListener('click',tema)


// const karta = {
//     egasi: 'Azimjon',
//     turi: "Humo",
//     balansi: 5000000,
//     bloklanganmi: false,
//
// sum: function (summa){
//     this.balansi = this.balansi - summa
//     console.log(summa + "Kartadan yechib olindi. Qolgan balansi:" + this.balansi);
// }
// };
// karta.sum(900000)


// const karta ={
//     egasi: 'Azimjon',
//     familiyasi: 'Usmonov',
//     KartaMuddati: 2030,
//     balans: 5000000,
//     blokmi: false,
//
// sum: function (summa){
//         if (this.balans === true){
//             console.log('Karta bloklangan')
//         }else if (this.balans < summa){
//             console.log('Kartada balans yetmaydi');
//         }else {
//             this.balans = this.balans - summa
//
//             console.log(summa + " yechib olindi. Qolgan balans: " + this.balans)
//         }
//
// }
// }
// karta.sum(5000000)

// const kartalar = [
//     { nomi: "Humo", balans: 5000000, asosiy: true },
//     { nomi: "Uzcard", balans: 12000000, asosiy: false },
//     { nomi: "Visa", balans: 3000000, asosiy: false}
// ];
//
// const visaKarta = kartalar.find((karta) => karta.nomi === "Visa"); {
//     console.log(visaKarta.balans)
//     }


//     const talabalar = [
//         { ism: "Azimjon", ball: 97},
//         { ism: "Jasur", ball: 60 },
//         { ism: "Malika", ball: 88 }
//     ];
//
//     console.log(talabalar[2].ism)
//
// const sumTalabalar = talabalar.filter((talaba) => talaba.ball > 80)
// console.log(sumTalabalar)
