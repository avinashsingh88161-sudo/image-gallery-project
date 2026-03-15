lightbox.option({
    showImageNumberLabel: false,
    fadeDuration: 200,
    resizeDuration: 200,
    wrapAround: true
});
document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.removeAttribute('data-title');
});
lightbox.option({
    showImageNumberLabel: false,
    resizeDuration: 100,
    fadeDuration: 100,
    imageFadeDuration: 100,
    wrapAround: true
});
document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.removeAttribute('data-title');
});

