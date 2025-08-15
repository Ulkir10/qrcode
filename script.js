

const inputElement = document.getElementById('input');
const buttonElement = document.querySelector('.btn');
const qrcodeContainer = document.getElementById('qrcode');
const codeColor = document.getElementById('codeColor');
const bgColor = document.getElementById('bgColor');

const generateQRCode = () => {
    const text = inputElement.value.trim();
    qrcodeContainer.innerHTML = ''; 
    if (text) {
        new QRCode(qrcodeContainer, {
            text: text,
            width: 200,
            height: 200,
            colorDark: codeColor.value,
            colorLight: bgColor.value,
            correctLevel: QRCode.CorrectLevel.H
        });
    }
};

buttonElement.addEventListener('click', generateQRCode);