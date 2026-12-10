const karta = {
  egasi: "Azimjon",
  familiya: "Usmonov",
  muddati: 2030,
  balans: 5000000,
  asos: false,

  sum: function (summa) {
    if (this.balans === true) {
      console.log("Karta bloklangan");
    } else if (this.balans < summa) {
      console.log("Kartada pul yetarli emas");
    } else {
      this.balans = this.balans - summa;

      console.log(summa + " Pul yechildi. Qolgan balans " + this.balans);
    }
  },
};
karta.sum(9000000);

function bos() {
  let asosiy = document.getElementById("asosiy");
  let paragrif = document.getElementById("paragrif");
  asosiy.style.textAlign = "center";
  asosiy.style.color = "#57a814";
  asosiy.style.backgroundColor = "#105598";
  asosiy.style.padding = '12px 20px'
  asosiy.style.bor = '10px'
  paragrif.textContent =
    "8-dekabr kuni shaxmatdan Jaxongir Sindorov 7 achkoga oldinda va yutuq u tomonda";
}


const mevalar = [
  'olma','nok', 'uzum',

]
console.log(mevalar);
mevalar.push('anor');
console.log(mevalar);
mevalar.unshift('banan');
console.log(mevalar);
mevalar.pop();
console.log(mevalar);
mevalar.shift()
console.log(mevalar);
mevalar.length
console.log(mevalar.length);
mevalar.at(-1)
console.log(mevalar.at(1));

mevalar.forEach(function (meva, index) {
  console.log(index + 10 + ". " + meva);
});
mevalar.forEach((meva, narx) =>{
  console.log((narx +1)+ "-meva:" +meva);
})

const mashinalar = ['Cobalt','Malibu','Damas'];

mashinalar.forEach((narsa,soni) => {
  console.log((soni + 1) + ". " + narsa);
})

const kartalar = ['Uzcart','Humo', 'Visa', 'Vestun']
kartalar.forEach((nomi,soni)=> {
  console.log((soni +10 ) + "- karta " + nomi);
})

const telefonlar = ['Iphone','Samsung','Xiaomi','Nokia'];
telefonlar.forEach((nomi,soni) => {
  console.log((soni + 1) + "- telefon " + nomi);
})

const dasturlar = ['Word','Excel','PowerPoint','Access'];
dasturlar.forEach((nomi,soni) => {
  console.log((soni +50) + ".nomi " + nomi)
});

const kitoblar = ['Dunyo adabiyoti','Ona tili','Matematika','Informatika'];
kitoblar.forEach((narsa,raqam) => {
  console.log((raqam +20) + " - " + narsa)
})

const dasturchilar = [
  { ism: 'Azimjon',yosh: 33,},
  { ism: 'Begzodjon',yosh: 25,},
  { ism: 'Yigitjon',yosh: 19,},
  { ism: 'Jaxongir',yosh: 18,},
  { ism: 'Miraziz',yosh: 15,}
]
dasturchilar.forEach((dasturchi, soni) => {
  console.log((soni + 1) + ". " + dasturchi.ism + " - " + dasturchi.yosh + " yoshda");
});

const mashina = [
  { nomi: 'Cobolt', kerak: 'rul', narx: 7800000,},
  { nomi: 'Mersedes', kerak: 'Balon', narx: 500000,},
  { nomi: 'Jetur', kerak: 'Kamera', narx: 900000,}
];
console.log(mashina);
mashina.push({ nomi: 'kaptiva', kerak: 'manitor', narx: 8000000 });
console.log(mashina);

mashina.forEach((sifat, soni) =>{
  console.log((soni +1) + "."+ sifat.nomi+ " - " + sifat.kerak + " - " + sifat.narx)
})

const mashinaK = mashina.filter((sifat) => sifat.narx > 45000);
console.log(mashinaK);

const sifat = mashina.map((btn) => {
  return {
    nomi: btn.nomi,
    narx: btn.narx + 3000,
  }

} )
console.log(sifat);

const kerak = mashina.map((btn) => btn.kerak);
console.log(kerak);