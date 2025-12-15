let input = document.getElementById('qr-text');
let btn = document.getElementById('generate-btn');
let img = document.getElementById('qr-image');

btn.addEventListener('click', function () {
    let inputValue = input.value;
    if (inputValue === '') {
        alert('Введіть хоч щось')
        return;
    }
    img.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + inputValue;
    img.style.display = 'block';
});