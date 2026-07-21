window.showFoodLoader = function(text = "Loading...") {
    // Inject the CSS file if it's not already in the head
    if (!document.getElementById('food-loader-css')) {
        const link = document.createElement('link');
        link.id = 'food-loader-css';
        link.rel = 'stylesheet';
        // Assume script is loaded from somewhere, we locate the path based on script tag url or hardcode relative to root.
        // As a fallback, since pages are inside folders (Admin/, Login/, Billing/), we can use flexible absolute/relative paths.
        // It's cleaner to just construct relative to our script location.
        const scripts = document.getElementsByTagName('script');
        let scriptPath = '';
        for (let s of scripts) {
            if (s.src && s.src.includes('loader.js')) {
                scriptPath = s.src.replace('loader.js', '');
                break;
            }
        }
        // If couldn't find, fallback to '../Shared/'
        if (!scriptPath) scriptPath = '../Shared/';
        
        link.href = scriptPath + 'loader.css';
        document.head.appendChild(link);
    }

    let overlay = document.getElementById('food-loader-overlay');
    
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'food-loader-overlay';
        overlay.className = 'food-loader-overlay';
        
        // An elegant pan that tosses food/steam into the air
        overlay.innerHTML = `
            <div class="pan-loader">
                <svg class="pan-svg" viewBox="0 0 100 100">
                    <!-- Pan Handle -->
                    <path d="M 30 65 L 10 50" />
                    <!-- Pan Base -->
                    <path d="M 30 65 Q 60 85 90 65 L 100 55 Q 65 55 20 50 Z" stroke-linejoin="round" />
                    <!-- Steam/Food jump traces -->
                    <path d="M 50 45 Q 45 25 50 15" class="food-toss"/>
                    <path d="M 70 50 Q 80 30 75 20" class="food-toss" style="animation-delay: 0.2s;"/>
                    <path d="M 90 50 Q 95 30 90 20" class="food-toss" style="animation-delay: 0.4s;"/>
                </svg>
            </div>
            <div class="food-loader-text" id="food-loader-text">${text}</div>
        `;
        document.body.appendChild(overlay);
    } else {
        document.getElementById('food-loader-text').innerText = text;
    }
    
    // Slight delay to allow DOM render before applying active visibility
    setTimeout(() => overlay.classList.add('active'), 10);
};

window.hideFoodLoader = function() {
    const overlay = document.getElementById('food-loader-overlay');
    if (overlay) {
        overlay.classList.remove('active');
        // Wait for CSS transition to fade out before removing
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.parentNode.removeChild(overlay);
            }
        }, 300);
    }
};
