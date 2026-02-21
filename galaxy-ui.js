function launchInInvisibleTab() {
    // 1. Open a new blank tab
    const win = window.open('about:blank', '_blank');
    if (!win) {
        alert("Pop-up blocked! Please allow pop-ups for this site.");
        return;
    }

    // 2. Style the new tab so the proxy takes up the whole screen
    win.document.body.style.margin = '0';
    win.document.body.style.height = '100vh';

    // 3. Create an iframe to hold your proxy content
    const iframe = win.document.createElement('iframe');
    iframe.style.border = 'none';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.margin = '0';
    iframe.src = window.location.href; // Loads your current proxy site into the blank tab

    win.document.body.appendChild(iframe);
    
    // 4. Redirect the original "suspicious" tab to a safe site like Google
    window.location.replace("https://google.com");
}

function handleSearch() {
    const input = document.getElementById('user-input').value;
    let targetUrl = "";

    // Check if the input is a valid URL or just a search term
    if (input.includes('.') && !input.includes(' ')) {
        // It's a URL (e.g., example.com)
        targetUrl = input.startsWith('http') ? input : 'https://' + input;
    } else {
        // It's a search term, redirect to DuckDuckGo
        targetUrl = 'https://duckduckgo.com/?q=' + encodeURIComponent(input);
    }

    // Send the final URL to the Ultraviolet Proxy Engine
    // (Assuming you are using the standard UV __uv$config prefix)
    window.location.href = __uv$config.prefix + __uv$config.encodeUrl(targetUrl);
}
