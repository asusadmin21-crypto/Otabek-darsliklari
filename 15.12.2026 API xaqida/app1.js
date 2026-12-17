// let yosh = 75;
//     boyi = 12;
// vazni = yosh + boyi;
// console.log(vazni);
//
// if  (yosh >= 90) {
//     console.log("Siz A toifa sertifikatga ega bo'ldingiz");
// } else if (yosh < 90 && yosh > 80) {
//     console.log("Siz B toifa sertifikatga ega bo'ldingiz");
// } else if (yosh < 80 && yosh > 70) {
//     console.log("Siz C toifa sertifikatga ega bo'ldingiz");
// }else if (yosh < 70 && yosh > 60) {
//     console.log("Siz D toifa sertifikatga ega bo'ldingiz");
// }else if (yosh < 60 && yosh > 50) {
//     console.log("Siz E toifa sertifikatga ega bo'ldingiz");
// }else if (yosh < 50 && yosh > 40) {
//     console.log("Siz F toifa sertifikatga ega bo'ldingiz");
// }else {
//     console.log("Sizda sertifikat yo'q");
// }

// const mehmonlar = ['Asror', 'Javlon','Karim','Asliddin', 'Abdulloh','Ahror']



// console.log(mehmonlar [0]);
// let numbers = [1,2,3,4,5,6,7,845]
//
// let result = mehmonlar.indexOf('Asliddin');
// console.log(result);

// let result1 = mehmonlar.includes('Asliddin');
// console.log(result1);
//
// let result2 = mehmonlar.includes('Asror');
// console.log(result2);
// let result1 = mehmonlar.concat(numbers);
// // includes
//
// let edi = 29
//
// console.log(edi >25);
// console.log(edi <25);
//
// let ism = prompt("Ismingizni kiriting");
// if (ism == "Asror") {
//     console.log("Siz admin panelga kirishingiz mumkin");
// } else if (ism == "Javlon") {
//     console.log("Siz admin panelga kirishingiz mumkin");
// } else if (ism == "Karim") {
//     console.log("Siz admin panelga kirishingiz mumkin");
// } else if (ism == "Asliddin") {
//     console.log("Siz admin panelga kirishingiz mumkin");
// } else if (ism == "Abdulloh") {
//     console.log("Siz admin panelga kirishingiz mumkin");
// } else if (ism == "Ahror") {
//     console.log("Siz admin panelga kirishingiz mumkin");
// } else {
//     console.log("Siz admin panelga kira olmaysiz");
// }

// alert(`Sizning ismingiz ${ism} ekan`)
//charAt()
//slice()
//toUpperCase()
//toLowerCase()

// for (let i = 0; i < mehmonlar.length; i++) {
//     console.log(mehmonlar[i]);
// }

// for (let i = 0; i < 10; i++){
//     console.log('Azimjon1')
// }
// for ism = [ahror]

const natija = [30,32,34,36,39,26,14,78,6]

for (let i = 0; i < natija.length; i++) {
        console.log('Sizning natijangiz:', natija[i]);

        if (natija[i] === 39) {
            console.log('Siz 39 ball yoki undan yuqori natija qo\'ldingiz');
        } else {
            console.log('Siz 39 balldan past natija qo\'ldingiz');
            break
        }
    }