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

// const natija = [30,32,34,36,39,26,14,78,6]
//
// for (let i = 0; i < natija.length; i++) {
//         console.log('Sizning natijangiz:', natija[i]);
//
//         if (natija[i] === 39) {
//             console.log('Siz 39 ball yoki undan yuqori natija qo\'ldingiz');
//         } else {
//             console.log('Siz 39 balldan past natija qo\'ldingiz');
//             break
//         }
//     }

// const baho = 'G'
// switch (baho) {
//     case 'A':
//         console.log('Siz A toifa sertifikatga ega bo\'ldingiz');
//         break
//     case "D":
//         console.log('Siz D toifa sertifikatga ega bo\'ldingiz');
//         break
//     case "B":
//         console.log('Siz B toifa sertifikatga ega bo\'ldingiz');
//         break
//     case "C":
//         console.log('Siz C toifa sertifikatga ega bo\'ldingiz');
//         break
//     case "E":
//         console.log('Siz E toifa sertifikatga ega bo\'ldingiz');
//         break
//     case "F":
//         console.log('Siz F toifa sertifikatga ega bo\'ldingiz');
//         break
//     default:
//         console.log('Sizda sertifikat yo\'q');
// }
// const talaba = 90
// switch (talaba) {
//     case 50:
//         console.log('Siz 50 ball yoki undan yuqori natija qo\'ldingiz');
//         break
//     case 40:
//         console.log('Siz 40 ball bor')
//         break
//     case 30:
//         console.log('Siz 30 ball bor')
//         break
//     case 20:
//         console.log('Siz 20 ball bor')
//         break
//     case 90:
//         console.log('Sizda 90 ball bor')
//     default:
//         console.log('Siz umuman ball olaolmadingiz iltimos keyingi yilga harakat qiling');
// }
//
// let ism = 25;
//
// if(true) {
//     let ism = 56
//     console.log(`Sizning yoshingiz ${ism} ekan`)
// }
//   console.log(' tashqarisidagi ism:', ism)

// for (let i = 1; i < 100; i++) {
//     console.log(i++)
// }
//  const ism = prompt("Ismingizni kiriting");
// const yosh = +prompt("Yoshingizni kiriting");
// const olim =`Assalomu alaykum ${ ism } ${ 2026 - yosh } yilda tug'ilgansiz, ${ yosh * 12 } oy, ${(( yosh * 365 ) /7.toFixed(0)) } hafta, ${ yosh * 365 }kun, ${ yosh*365*24 }soat, ${yosh*365*24*60}daqiqa, ${yosh*365*24*60*60} soniya yashagansiz. 👌`
//
// alert(olim)


// const ism = prompt('Ism kiriting')
// const  ismlar = ['Asliddin','Muhammadziyo','Azimjon']
//
// if (ismlar.includes(ism)){
//     alert(`Ha ${ism} bor`)
// } else {
//     alert(`Afsus ${ism} yo'q`)
// }

// const viloyatNomi = prompt('Viloyatni kiriting')
//
// switch (viloyatNomi){
//     case 'Namangan':
//         alert('Namangan aholisida 5 mln shxslar yashaydi')
//         break
//     case 'Toshkent':
//         alert('Toshkent aholisi 2000ming ta shaxs yashaydi')
//         break
//     case 'Samarqand':
//         alert('Samarqand qadimiy shahar siz borganmisiz')
//         break
//     default:
//         alert(`Hozirda bazamizda ${viloyatNomi} viloyat mavjud emas`)
// }
// lupda karra hosil qilish
// const belgilar = prompt('Nimadir yozing')
//
// let meyor = 25
//
// if (belgilar.length > meyor){
//     alert(` Siz ${meyor} kiritishingiz mumkin, lekin hozirda siz hovliqib ${belgilar.length} ta belgi kiritdingiz, ${belgilar.length - meyor} ta ko'p`)
// }else {
//     alert(` Siz ${meyor} kiritishingiz mumkin, va hozirda siz hovliqib ${belgilar.length} ta belgi kiritdingiz, Yana ${belgilar.length - meyor} ta belgi kiritishingiz mumkin`)
// }

// function salom (){
//     console.log('Salom blue')
// }
// salom()
// salom()
// salom()
//
// const salom1  = function (){
//     console.log('Salom grey')
// }
//
// salom1()
// salom1()
// salom1()
//
// const salom2 = () => {
//     console.log('Salom Bolalar')
// }
// salom2()
// salom2()
// salom2()
//
// const hello = function (name,son = 'kech'){
//     console.log(`Hayirli ${son} ${name} `)
// }
// hello('Azimjon','tong')

// const man = function (java){
//     return 3.14 * java ** 2
// }
// const a = man(5)
//
// const sud = (maxsulot, foiz) => {
//     let total = 0
//
//     for (let i = 0; i < maxsulot.length; i++){
//         total += maxsulot[i] + maxsulot[i] * foiz
//     }
//     return total
// }
// const daryo = sud([100,200,300], 0.2)
// console.log(daryo)

// function salom (yosh, ism){
//     const birnarsa = 2026-yosh
//     console.log(`${ism} siz ${birnarsa} yoshga kirdingiz`)
//     return birnarsa
// }
// const birnarsa = salom(1994, 'Azimjon')
// const ismlar = ['Asliddin','Muhammadziyo','Mohlaroyim','Azimjon','Mohichehra']
// const aismlar = []
// // for (let i = 0; i < ismlar.length; i++) {
// //     console.log(ismlar[i])
// // }
//
//
// ismlar.forEach(function (ism, index) {
//     const ism1 = ism.charAt(0).toUpperCase() + ism.slice(1).toLowerCase()+ 'zo\'r'
//     aismlar.push(ism1)
// })
// console.log(aismlar)
// const user = {
//     // Bular odamning MA'LUMOTLARI (nimasi bor?)
//     name: 'Ahror',
//     age: 24,
//     email: 'akhrorteacher@gmail.com',
//     location: "Farg'ona",
//     lang: ['uzbek', 'russian', 'english'],
//
//     // Bular odamning HARAKATLARI (nima qila oladi?)
//     login: function () {
//         console.log('Siz bu saytdagi sahifangiznga kirdingiz.')
//     },
//     logout: function () {
//         console.log('Siz bu saytdagi sahifangizni tark etdingiz.')
//     },
//     speak: function () {
//         // Hozircha ichi bo'sh — bu yerga hali buyruq yozilmagan
//     }
// }
//
// // Harakatlarni ishga tushirish:
// user.login()
// user.logout()

// const data = [[1,2,3], 'sariq', [4,5,6], true,false]
// const data1 = []
//
// data.forEach((item) =>{
//     const result = Array.isArray(item)
//     if (result){
//         data1.push(item)
//     }
// })
// console.log(data1)

// const piyola = document.querySelector('a')
// console.log(piyola.getAttribute('href'))
//
// piyola.setAttribute('href', 'https://www.youtube.com')
// piyola.textContent = 'Salom YouTube'
//
// const qaxva = document.querySelector('p')
// console.log(qaxva.getAttribute('class'))
// qaxva.setAttribute('class', 'yurtim')
// qaxva.setAttribute('style', 'color: red; font-size: 30px; font-weight: bold; text-align: center;')
//
//
//
// const choy1 = document.querySelector('h1')
// console.log(choy1.getAttribute('class'))
// choy1.setAttribute('class', 'choyIch')
// choy1.setAttribute('style', 'color: blue; font-size: 50px; font-weight: bold; text-align: center;')
//
//
// const rang = document.querySelector('h1')
// rang.style.color = '#251414'
//
// const rang1 = document.querySelector('p')
// rang1.style.color = '#251414'
// const rang2 = document.querySelector('a');
// console.log(rang2.getAttribute('class'))
// rang2.setAttribute('class', 'link')
// rang2.setAttribute('style', 'color: green; font-size: 30px; font-weight: bold; text-align: center;')

// const choy = document.querySelector('h1')
// choy.style.color = 'blue'
// choy.style.fontSize = '50px'
// choy.style.fontWeight = 'bold'
// choy.style.textAlign = 'center'
//
// const choy1 = document.querySelector('p')
// choy1.style.color = 'red'
// choy1.style.fontSize = '30px'
// choy1.style.fontWeight = 'bold'
// choy1.style.textAlign = 'center'
//
// const choy2 = document.querySelector('a')
// choy2.style.color = 'green'
// choy2.style.fontSize = '30px'
// choy2.style.fontWeight = 'bold'
// choy2.style.textAlign = 'center'

// const choy = document.querySelector('p')
// choy.classList.add('text')
// choy.classList.remove('text')
// choy.classList.add('textlist')


// const olov = document.querySelectorAll('p')
// olov.forEach((item) => {
//     if (item.textContent.includes('kaltak')) {
//         item.classList.add('kaltak')
//     }
//
//     if (item.textContent.includes('sum')) {
//         item.classList.add('sum')
//     }
//
// })
//
// const olov1 = document.querySelector('h1')
// olov1.classList.toggle('textlist')
// olov1.classList.toggle('textlist')

// const article = document.querySelector('article')
//
// console.log(article.children)
//
// Array.from(article.children).forEach((child ) => {
//     child.classList.add('textlist')
//
// })

// const mahalla = document.querySelector('h2')
// console.log(mahalla.parentElement)
// console.log(mahalla.nextElementSibling)
// console.log(mahalla.previousElementSibling)
// console.log(mahalla.nextElementSibling.nextElementSibling)
// // console.log(mahalla.previousElementSibling.previousElementSibling)
// console.log(mahalla.nextElementSibling.nextElementSibling.nextElementSibling)
// console.log(mahalla.parentElement.parentElement)
//
// console.log(mahalla.nextElementSibling.parentElement.children)

// const button = document.querySelector('button')
// button.addEventListener('click', () => {
//     console.log('Button bosildi')
// })
//
// const kerak = document.querySelectorAll('li')
// kerak.forEach((item) => {
//     item.addEventListener('click', () => {
//         console.log(`Siz ${item.textContent} ni bosdingiz`)
//     })
// })
//
// const input = document.querySelector('input')
// input.addEventListener('input', (event) => {
//     console.log(`Siz ${event.target.value} ni yozdingiz`)
// })

//
// const form = document.querySelector('form')
// form.addEventListener('submit', (event) => {
//     event.preventDefault()
//     const input = document.querySelector('input')
//     console.log(`Siz ${input.value} ni yozdingiz va submit qildingiz`)
// })

// const button = document.querySelectorAll('li')
//
// button.forEach((item) => {
//     item.addEventListener('click', () => {
//         console.log('Siz birnimani bilmay bosdingiz')
//     })
// })

const set = document.querySelectorAll('li')
set.forEach((set) => {
    set.addEventListener('click', () => {
        console.log(`Siz ${set.textContent} ni bosdingiz`)
    })
})
ul.addEventListener('click', (event) => {
    if (event.target.tagName === 'LI') {
        console.log(`Siz ${event.target.textContent} ni bosdingiz`)
    }
})

// const savol = document.querySelectorAll('li')
// savol.forEach((savol) => {
//     savol.addEventListener('click', (e) => {
//         console.log('Siz adashmadingizmi yoldan')
//         e.stopPropagation()
//     })
// })
//
// ul.addEventListener('click', (event) => {
//     console.log('Siz bosmanng jonga tegdingiz')
// })


// const items = document.querySelectorAll('li')
//
// items.forEach((item) => {
//     item.addEventListener('click', (e) => {
//         // e.target.remove()
//         console.log('CLICKED LI')
//         // e.stopPropagation()
//     })
// })
//
// ul.addEventListener('click', () => {
//     console.log('CLICKED UL')
// })

