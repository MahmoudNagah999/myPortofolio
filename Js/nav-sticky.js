/* Sticky navbar helper: toggles .is-scrolled for the hairline border and keeps --nav-h
   equal to the real header height so anchor links stop below the header. */
(function () {
    'use strict';

    var header = document.querySelector('.nav');
    if (!header) return;

    // Keep html's scroll-padding-top exactly equal to the header height (handles wrapping/zoom)
    function syncHeight() {
        document.documentElement.style.setProperty('--nav-h', header.offsetHeight + 'px');
    }

    // Add the border state as soon as the page moves (cheap class toggle, no layout reads)
    function onScroll() {
        var y = window.pageYOffset || document.documentElement.scrollTop || 0;
        header.classList.toggle('is-scrolled', y > 8);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncHeight);
    syncHeight();
    onScroll();
})();
