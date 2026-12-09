function tun1(){
    document.getElementById("asosiy").style.backgroundColor = "lightyellow";
    document.getElementById("kun").style.display = "inline-block";
    document.getElementById("tun").style.display = "none";
}
function kun1(){
    document.getElementById("asosiy").style.backgroundColor = "lightblue";
    document.getElementById("tun").style.display = "inline-block";
    document.getElementById("kun").style.display = "none";
}
function harita(){
    let shaharlar = document.getElementById('joylashuv').value;

    document.querySelector('iframe').src = `https://www.google.com/maps?q=${shaharlar}&output=embed`;
}