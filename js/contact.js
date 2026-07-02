document.addEventListener('DOMContentLoaded', () => {
    // 1. CONTACT FORM VALIDATION
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const submitBtn = document.getElementById('contact-submit');
    const successMsg = document.getElementById('contact-success');

    function validateEmail(email) {
        return /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email);
    }

    function checkForm() {
        const isNameValid = nameInput.value.trim().length >= 2;
        const isEmailValid = validateEmail(emailInput.value);
        const isMessageValid = messageInput.value.trim().length >= 10;

        document.getElementById('name-error').style.display = isNameValid || nameInput.value === '' ? 'none' : 'block';
        document.getElementById('email-error').style.display = isEmailValid || emailInput.value === '' ? 'none' : 'block';
        document.getElementById('message-error').style.display = isMessageValid || messageInput.value === '' ? 'none' : 'block';

        submitBtn.disabled = !(isNameValid && isEmailValid && isMessageValid);
    }

    nameInput.addEventListener('input', checkForm);
    emailInput.addEventListener('input', checkForm);
    messageInput.addEventListener('input', checkForm);

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        successMsg.style.display = 'block';
        contactForm.reset();
        submitBtn.disabled = true;
        setTimeout(() => { successMsg.style.display = 'none'; }, 5000);
    });

    // 2. SHARE RECIPE & IMAGE PREVIEW
    const shareForm = document.getElementById('share-form');
    const platImageInput = document.getElementById('plat-image');
    const previewImg = document.getElementById('preview-img');
    const previewText = document.getElementById('preview-text');

    platImageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                previewImg.src = event.target.result;
                previewImg.style.display = 'block';
                previewText.style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });

    shareForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nom = document.getElementById('plat-nom').value;
        const pays = document.getElementById('plat-pays').value;
        const image = previewImg.src;

        const newRecipe = {
            id: Date.now(),
            nom,
            pays,
            image
        };

        const communityRecipes = JSON.parse(localStorage.getItem('community_recipes') || '[]');
        communityRecipes.unshift(newRecipe);
        localStorage.setItem('community_recipes', JSON.stringify(communityRecipes));

        shareForm.reset();
        previewImg.style.display = 'none';
        previewText.style.display = 'block';
        displayCommunityRecipes();
    });

    // 3. COMMUNITY GALLERY
    function displayCommunityRecipes() {
        const grid = document.getElementById('community-grid');
        let recipes = JSON.parse(localStorage.getItem('community_recipes') || '[]');

        // Initial examples if empty
        if (recipes.length === 0) {
            recipes = [
                { id: 1, nom: "Tarte Tatin", pays: "France", image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=400&q=80" },
                { id: 2, nom: "Gyoza", pays: "Japon", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=400&q=80" },
                { id: 3, nom: "Guacamole", pays: "Mexique", image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80" }
            ];
            localStorage.setItem('community_recipes', JSON.stringify(recipes));
        }

        grid.innerHTML = '';
        recipes.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'community-card fade-in visible';
            card.innerHTML = `
                <img src="${recipe.image}" class="community-img" alt="${recipe.nom}">
                <div class="community-info">
                    <h4>${recipe.nom}</h4>
                    <p><i class="fas fa-globe"></i> ${recipe.pays}</p>
                </div>
                <button class="delete-btn" title="Supprimer" onclick="deleteCommunityRecipe(${recipe.id})">
                    <i class="fas fa-times"></i>
                </button>
            `;
            grid.appendChild(card);
        });
    }

    // Global function for delete button
    window.deleteCommunityRecipe = (id) => {
        let recipes = JSON.parse(localStorage.getItem('community_recipes') || '[]');
        recipes = recipes.filter(r => r.id !== id);
        localStorage.setItem('community_recipes', JSON.stringify(recipes));
        displayCommunityRecipes();
    };

    displayCommunityRecipes();
});
