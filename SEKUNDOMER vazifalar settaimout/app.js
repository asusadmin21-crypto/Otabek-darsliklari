// function color(color1){
//     document.getElementById('body').style.backgroundColor = color1;
// }
// // color()
// function kutibTur(){
//     color('red')
// }
//
//
//
//
// setTimeout(kutibTur, 3000);
// color('blue')

// const hisobla = (a,b) =>{
//     console.log(a+b);
// }
// const test = ()=>{
//     hisobla(8,8)
// }
// setTimeout(test, 1000);

const asos = document.getElementById('asos');
const korsat = () => {
    asos.style.display = 'block';
};
const yashir = () => {
    asos.style.display = 'none';
    document.body.style.backgroundColor = '#784d4d';
};
setTimeout(korsat, 3000);
setTimeout(yashir, 6000);