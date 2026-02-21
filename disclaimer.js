function closeDisclaimer() {
    document.getElementById('disclaimer-modal').style.display = 'none';
    localStorage.setItem('disclaimerAccepted', 'true');
}

window.addEventListener('load', () => {
    if (localStorage.getItem('disclaimerAccepted') === 'true') {
        document.getElementById('disclaimer-modal').style.display = 'none';
    }
});
