document.addEventListener('DOMContentLoaded', () => {
    // 1. HERO SLIDER
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, 5000); // Change every 5 seconds

    // 2. SEARCH REDIRECTION
    const searchForm = document.getElementById('hero-search');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const searchTerm = searchForm.querySelector('input').value;
            window.location.href = `recettes.html?search=${encodeURIComponent(searchTerm)}`;
        });
    }

    // 3. PLAT DU JOUR (Random selection)
    const platContainer = document.getElementById('plat-du-jour-container');
    if (platContainer && typeof recipes !== 'undefined') {
        const randomIndex = Math.floor(Math.random() * recipes.length);
        const plat = recipes[randomIndex];

        platContainer.innerHTML = `
            <div class="plat-du-jour-img" style="background-image: url('${plat.image}')"></div>
            <div class="plat-du-jour-info">
                <h3>${plat.nom}</h3>
                <div class="plat-du-jour-meta">
                    <span><i class="fas fa-globe"></i> ${plat.pays}</span>
                    <span><i class="fas fa-clock"></i> ${plat.temps}</span>
                    <span><i class="fas fa-signal"></i> ${plat.difficulte}</span>
                </div>
                <p>${plat.etapes[0]}...</p>
                <a href="recettes.html?id=${plat.id}" class="btn" style="align-self: flex-start; margin-top: 1rem;">Voir la recette</a>
            </div>
        `;
    }
});
