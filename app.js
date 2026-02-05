// Sélection des éléments
const lotForm = document.getElementById('lot-form');
const displayGrid = document.getElementById('lots-display');

// 1. Écouter la soumission du formulaire
lotForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Récupérer les données
    const nouveauLot = {
        id: Date.now(),
        nom: document.getElementById('lot-name').value,
        taille: document.getElementById('lot-size').value,
        pieces: document.getElementById('lot-count').value,
        prix: document.getElementById('lot-price').value
    };

    // Sauvegarder (Simulé pour l'instant avec le localStorage)
    sauvegarderLot(nouveauLot);
    
    // Réinitialiser le formulaire
    lotForm.reset();
    
    // Mettre à jour l'affichage
    afficherLots();
});

// 2. Fonction pour sauvegarder
function sauvegarderLot(lot) {
    const archives = JSON.parse(localStorage.getItem('babySwitch_lots')) || [];
    archives.unshift(lot);
    localStorage.setItem('babySwitch_lots', JSON.stringify(archives));
}

// 3. Fonction pour afficher les annonces
function afficherLots() {
    const archives = JSON.parse(localStorage.getItem('babySwitch_lots')) || [];
    
    displayGrid.innerHTML = archives.map(lot => `
        <div class="lot-card">
            <div class="lot-badge">${lot.taille} mois</div>
            <h4>${lot.nom}</h4>
            <p>📦 ${lot.pieces} pièces</p>
            <div class="lot-footer">
                <span class="price">${lot.prix}€</span>
                <button class="btn-buy">Acheter</button>
            </div>
        </div>
    `).join('');
}

// Charger les lots au démarrage
window.onload = afficherLots;
