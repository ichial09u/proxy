function cloakTab(title, faviconUrl) {
    // Change the tab title
    document.title = title;

    // Find and change the favicon
    let link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'shortcut icon';
    link.href = faviconUrl;
    
    // If the link wasn't already in the head, add it
    document.getElementsByTagName('head')[0].appendChild(link);
    
    // Optional: Save to LocalStorage so it stays cloaked after refresh
    localStorage.setItem('tabTitle', title);
    localStorage.setItem('tabIcon', faviconUrl);
}

// Check for saved settings on page load
window.onload = function() {
    const savedTitle = localStorage.getItem('tabTitle');
    const savedIcon = localStorage.getItem('tabIcon');
    if (savedTitle && savedIcon) {
        cloakTab(savedTitle, savedIcon);
    }
};

function resetTab() {
    // Reset to default title and favicon
    document.title = 'Galaxy Proxy';
    let link = document.querySelector("link[rel*='icon']") || document.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'shortcut icon';
    link.href = '/favicon.ico'; // Default favicon path
    document.getElementsByTagName('head')[0].appendChild(link);
    localStorage.removeItem('tabTitle');
    localStorage.removeItem('tabIcon');
}

// Panic Key: Redirect to safe site on Escape

document.addEventListener('keydown', function(e) {
    if (e.key === "Escape") {
        window.location.replace("https://classroom.google.com");
    }
});
