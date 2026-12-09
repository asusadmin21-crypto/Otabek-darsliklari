function bos(){
    document.getElementById('asosiy').style.background = '#262633'
    document.getElementById('btn1').style.display = 'inline-block'
    document.getElementById('btn').style.display = 'none'

}
function bos1(){
    document.getElementById('asosiy').style.background = '#fff'
    document.getElementById('btn').style.display = 'inline-block'
    document.getElementById('btn1').style.display = 'none'

}
function xarita(){
    let shaharlar = document.getElementById('shaharlar').value;

    document.querySelector('iframe').src = `https://www.google.com/maps?q=${shaharlar}&output=embed`;
}


