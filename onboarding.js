function startGalaxy() {
    const nameInput = document.getElementById('user-name-input').value;
    const container = document.getElementById('onboarding-container');

    if (nameInput.trim() === "") {
        alert("Please enter a name traveler!");
        return;
    }

    // 1. Save the name for later (to show in the header)
    localStorage.setItem('galaxyUser', nameInput);

    // 2. Trigger the Exit Animation
    container.classList.add('exit-animation');

    // 3. After the animation finishes, hide onboarding and show the proxy
    setTimeout(() => {
        container.style.display = 'none';
        // Logic to show your main search bar goes here
        document.getElementById('main-proxy-ui').style.display = 'block';
        console.log("Welcome, " + nameInput);
    }, 800); // Matches the 0.8s CSS exit-animation duration
}
