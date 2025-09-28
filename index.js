const qr_formEl = document.getElementById('qr_form');
const qrimageEl = document.getElementById('qr_image');
const qrContainerEl = document.getElementById('qrContainer');
const qr_inputTextEl = document.getElementById('qrtext');
const generateBtnEl = document.getElementById('generateBtn');

const renderQrCode = (url) => {
    if(!url) return;
    generateBtnEl.innerText = "Generating QR Code...";
    qrimageEl.src = url;
    
    const onImageLoad = () => {
        const internal = setInterval(() => {
            qrContainerEl.classList.add("show");
            clearInterval(internal);
            generateBtnEl.innerText = "Generate QR Code";
        }, 500);

    };
    console.log(qrimageEl, "image");
    qrimageEl.addEventListener("load", onImageLoad);
};

qr_formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(qr_formEl);
    const text = formData.get('qrtext');
    console.log(text);
    const qrCodeUrl = ` https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`;
    renderQrCode(qrCodeUrl);
});

qr_inputTextEl.addEventListener("submit", (event) => {
    if(!qr_inputTextEl.value.trim()) {
        qrContainerEl.classList.remove("show");
    }
});
