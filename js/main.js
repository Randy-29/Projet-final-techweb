document.addEventListener('DOMContentLoaded', () => {
    // Navigation mobile (Sidebar)
    const hamburger = document.querySelector('.hamburger');
    const sidebar = document.querySelector('.sidebar');
    const closeBtn = document.querySelector('.close-btn');
    const overlay = document.querySelector('.overlay');

    const toggleSidebar = () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : 'initial';
    };

    if (hamburger) hamburger.addEventListener('click', toggleSidebar);
    if (closeBtn) closeBtn.addEventListener('click', toggleSidebar);
    if (overlay) overlay.addEventListener('click', toggleSidebar);

    // Fermer la sidebar lors du clic sur un lien (utile pour les single pages ou navigation fluide)
    const sidebarLinks = document.querySelectorAll('.sidebar-links a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = 'initial';
        });
    });

    // Animations au défilement (Fade-in)
    const fadeElems = document.querySelectorAll('.fade-in');

    const appearanceOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearanceOnScroll = new IntersectionObserver((entries, appearanceOnScroll) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            appearanceOnScroll.unobserve(entry.target);
        });
    }, appearanceOptions);

    fadeElems.forEach(elem => {
        appearanceOnScroll.observe(elem);
    });
});
