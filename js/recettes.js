document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('recipes-container');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('recipe-search');
    const modal = document.getElementById('recipe-modal');
    const modalBody = document.getElementById('modal-content-body');
    const closeModal = document.querySelector('.close-modal');

    let currentContinent = 'Tous';
    let searchQuery = '';

    // 1. URL PARAMETERS HANDLING
    const urlParams = new URLSearchParams(window.location.search);
    const continentParam = urlParams.get('continent');
    const searchParam = urlParams.get('search');
    const idParam = urlParams.get('id');

    if (continentParam) {
        currentContinent = continentParam;
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.continent === currentContinent);
        });
    }
    if (searchParam) {
        searchQuery = searchParam.toLowerCase();
        searchInput.value = searchParam;
    }

    // 2. DISPLAY RECIPES
    function displayRecipes() {
        container.innerHTML = '';
        const filtered = recipes.filter(r => {
            const matchesContinent = currentContinent === 'Tous' || r.continent === currentContinent;
            const matchesSearch = r.nom.toLowerCase().includes(searchQuery) || r.pays.toLowerCase().includes(searchQuery);
            return matchesContinent && matchesSearch;
        });

        if (filtered.length === 0) {
            container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">Aucune recette trouvée.</p>';
            return;
        }

        filtered.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'recipe-card fade-in';
            card.innerHTML = `
                <div class="recipe-img" style="background-image: url('${recipe.image}')"></div>
                <div class="recipe-info">
                    <span class="difficulty-badge diff-${recipe.difficulte.toLowerCase()}">${recipe.difficulte}</span>
                    <h3>${recipe.nom}</h3>
                    <div class="recipe-meta">
                        <span><i class="fas fa-globe"></i> ${recipe.pays}</span>
                        <span><i class="fas fa-clock"></i> ${recipe.temps}</span>
                    </div>
                </div>
            `;
            card.addEventListener('click', () => openModal(recipe));
            container.appendChild(card);

            // Re-trigger fade-in
            setTimeout(() => card.classList.add('visible'), 50);
        });
    }

    // 3. FILTERING & SEARCH
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentContinent = btn.dataset.continent;
            displayRecipes();
        });
    });

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        displayRecipes();
    });

    // 4. MODAL LOGIC
    function openModal(recipe) {
        const likedRecipes = JSON.parse(localStorage.getItem('liked_recipes') || '[]');
        const isLiked = likedRecipes.includes(recipe.id);
        const localLikes = parseInt(localStorage.getItem(`likes_${recipe.id}`) || recipe.likes);

        modalBody.innerHTML = `
            <div class="modal-recipe-header">
                <img src="${recipe.image}" alt="${recipe.nom}" class="modal-recipe-img">
                <div class="modal-recipe-main">
                    <h2>${recipe.nom}</h2>
                    <p><strong>Pays:</strong> ${recipe.pays} | <strong>Continent:</strong> ${recipe.continent}</p>
                    <p><strong>Difficulté:</strong> ${recipe.difficulte} | <strong>Temps:</strong> ${recipe.temps}</p>
                </div>
            </div>
            <div class="modal-body">
                <div class="ingredients">
                    <h4>Ingrédients</h4>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>
                <div class="steps">
                    <h4>Étapes de préparation</h4>
                    <ol>
                        ${recipe.etapes.map(etape => `<li>${etape}</li>`).join('')}
                    </ol>
                    <div class="chef-tip">
                        <strong>Conseil du Chef :</strong> ${recipe.conseilChef}
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="like-btn ${isLiked ? 'liked' : ''}" id="like-btn-${recipe.id}">
                    <i class="fas fa-heart"></i> <span id="like-count-${recipe.id}">${localLikes}</span> J'ai testé
                </button>
            </div>
        `;
        modal.style.display = 'flex';

        const likeBtn = document.getElementById(`like-btn-${recipe.id}`);
        const likeCountSpan = document.getElementById(`like-count-${recipe.id}`);

        likeBtn.addEventListener('click', () => {
            let liked = JSON.parse(localStorage.getItem('liked_recipes') || '[]');
            let count = parseInt(localStorage.getItem(`likes_${recipe.id}`) || recipe.likes);

            if (liked.includes(recipe.id)) {
                liked = liked.filter(id => id !== recipe.id);
                count--;
                likeBtn.classList.remove('liked');
            } else {
                liked.push(recipe.id);
                count++;
                likeBtn.classList.add('liked');
            }

            localStorage.setItem('liked_recipes', JSON.stringify(liked));
            localStorage.setItem(`likes_${recipe.id}`, count);
            likeCountSpan.textContent = count;
        });
    }

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) modal.style.display = 'none';
    });

    // 5. INITIAL LOAD
    displayRecipes();

    // If ID param exists, open that recipe immediately
    if (idParam) {
        const recipe = recipes.find(r => r.id == idParam);
        if (recipe) openModal(recipe);
    }
});
