document.addEventListener('DOMContentLoaded', () => {
    const tooltip = document.getElementById('map-tooltip');
    const continents = document.querySelectorAll('.continent-path');

    const continentData = {
        'Asie': 'Berceau de la diversité : Umami, épices et techniques ancestrales (wok, vapeur).',
        'Europe': 'Patrimoine mondial : Terroir, sauces mères et transmission des traditions.',
        'Afrique': 'Convivialité et épices : Cuisson lente, céréales anciennes et partage.',
        'Amériques': 'Métissage culturel : Maïs, piments et fusion des influences mondiales.',
        'Moyen-Orient': 'Art du mezzé : Hospitalité, épices rares et saveurs millénaires.',
        'Océanie': 'Fusion et fraîcheur : Produits de la mer, cuisine en plein air et traditions maories.'
    };

    continents.forEach(continent => {
        continent.addEventListener('mouseover', (e) => {
            const id = continent.id;
            tooltip.innerHTML = `<strong>${id}</strong><br>${continentData[id] || ''}`;
            tooltip.style.display = 'block';
        });

        continent.addEventListener('mousemove', (e) => {
            tooltip.style.left = (e.pageX + 10) + 'px';
            tooltip.style.top = (e.pageY + 10) + 'px';
        });

        continent.addEventListener('mouseout', () => {
            tooltip.style.display = 'none';
        });

        continent.addEventListener('click', () => {
            window.location.href = `recettes.html?continent=${continent.id}`;
        });
    });
});
