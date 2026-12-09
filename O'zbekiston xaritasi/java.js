function tun1() {
    document.getElementById('asosiy').style.backgroundColor = "#6b2727";
    document.getElementById('kun').style.display = 'inline-block';
    document.getElementById('tun').style.display = 'none';
}

function kun1() {
    document.getElementById('asosiy').style.backgroundColor = "white";
    document.getElementById('tun').style.display = 'inline-block';
    document.getElementById('kun').style.display = 'none';
}

function xarita() {
    let dunyo = document.getElementById('shahar').value;
    document.querySelector('iframe').src = `https://www.google.com/maps?q=${dunyo}&output=embed`;
}