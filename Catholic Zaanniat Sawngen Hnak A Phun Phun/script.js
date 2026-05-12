// Function to switch from Intro to Main Menu
function showMain() {
    document.getElementById('intro-page').classList.remove('active');
    document.getElementById('main-page').classList.add('active');
}

// Register Service Worker for Offline Use
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker Registered'))
            .catch(err => console.log('Service Worker Failed', err));
    });
}

        function showPage(pageId) {
            // Hide menu
            document.getElementById('main-menu').style.display = 'none';
            // Hide all pages
            var pages = document.getElementsByClassName('page');
            for (var i = 0; i < pages.length; i++) {
                pages[i].style.display = 'none';
            }
            // Show selected page
            document.getElementById(pageId).style.display = 'block';
            window.scrollTo(0,0);
        }

        function showMenu() {
            // Hide all pages
            var pages = document.getElementsByClassName('page');
            for (var i = 0; i < pages.length; i++) {
                pages[i].style.display = 'none';
            }
            // Show menu
            document.getElementById('main-menu').style.display = 'flex';
        }
    