const downloadStatus = document.querySelector('.download-status');
let messageTimeout;

document.querySelectorAll('[data-download]').forEach((button) => {
  button.addEventListener('click', () => {
    clearTimeout(messageTimeout);
    downloadStatus.textContent = 'This is a demo. No download is available.';
    messageTimeout = setTimeout(() => {
      downloadStatus.textContent = '';
    }, 4000);
  });
});
