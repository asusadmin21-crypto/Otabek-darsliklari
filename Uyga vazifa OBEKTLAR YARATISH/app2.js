
let maxsulot = {};

const bos = () => {

    let nomi = document.getElementById('nomi').value;
    let narxi = document.getElementById('narx').value;
    let rangi = document.getElementById('rang').value;

    maxsulot.nomi = nomi;
    maxsulot.narxi = narxi;
    maxsulot.rangi = rangi;

    console.log(maxsulot);


    document.getElementById('nomi').value = "";
    document.getElementById('narx').value = "";
    document.getElementById('rang').value = "";

};

// const nomber = -9
// if (nomber > 0){
//     console.log('Berilgan son musbat');
// }else if (nomber === 0){
//     console.log('Berilgan son 0');
// }else {
//     console.log('Berilgan son manfiy');
// }
// // console.log(nomber)
// const text = document.createTextNode("Azimjon Usmonov")
// console.log(text)