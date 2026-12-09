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
