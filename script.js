const toastBox = document.getElementById('toastBox');

const successMsg = '<i class="fa-solid fa-circle-check"></i> Successfully submitted';
const errorMsg = '<i class="fa-solid fa-circle-xmark"></i> Please fix the error';
const invalidMsg = '<i class="fa-solid fa-circle-exclamation"></i> Invalid input, check again';

function showToast(msg) {
    const toast = document.createElement('div');
    toast.classList.add('toast');

    // Determine toast type
    if(msg.includes('Successfully')) toast.classList.add('success');
    if(msg.includes('error')) toast.classList.add('error');
    if(msg.includes('Invalid')) toast.classList.add('invalid');

    toast.innerHTML = msg;
    toastBox.appendChild(toast);

    // Remove toast after 6 seconds
    setTimeout(() => {
        toast.remove();
    }, 6000);
}
