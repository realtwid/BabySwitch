// On attend que le HTML soit chargé
document.addEventListener('DOMContentLoaded', () => {
    afficherLots();
});

const lotForm = document.getElementById('lot-form');
const displayGrid = document.getElementById('lots-display');

// LA FONCTION DE NAVIGATION
function naviguer(pageId, element) {
    // 1. Cacher toutes les sections
    document.querySelectorAll('.page-content').forEach(section => {
        section.style.display = 'none';
    });

    // 2. Afficher la section demandée
    const pageCible = document.getElementById('page-' + pageId);
    if (pageCible) {
        pageCible.style.display = 'block';
    }

    // 3. Gérer les boutons du menu
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // On ajoute 'active' au bouton cliqué (si on a passé l'élément)
    if (element) {
        element.classList.add('active');
    }
}

// LE RESTE DE TA LOGIQUE (Formulaire)
lotForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nouveauLot = {
        id: Date.now(),
        nom: document.getElementById('lot-name').value,
        taille: document.getElementById('lot-size').value,
        pieces: document.getElementById('lot-count').value,
        prix: document.getElementById('lot-price').value
    };

    sauvegarderLot(nouveauLot);
    lotForm.reset();
    afficherLots();
    
    // APRÈS VENTE : Retour auto à l'accueil
    // On simule un clic sur le bouton accueil pour déclencher naviguer()
    document.querySelector('.tab-btn').click(); 
});

function sauvegarderLot(lot) {
    const archives = JSON.parse(localStorage.getItem('babySwitch_lots')) || [];
    archives.unshift(lot);
    localStorage.setItem('babySwitch_lots', JSON.stringify(archives));
}

function afficherLots() {
    const archives = JSON.parse(localStorage.getItem('babySwitch_lots')) || [];
    
    // Si aucune annonce, on affiche un petit message sympa
    if (archives.length === 0) {
        displayGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #a0a0a0; margin-top: 2rem;">
            Aucun lot pour le moment. Soyez le premier à vendre ! 🚀
        </p>`;
        return;
    }

    displayGrid.innerHTML = archives.map(lot => `
        <div class="lot-card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div class="lot-badge">${lot.taille}</div>
                <button onclick="supprimerLot(${lot.id})" style="background:none; border:none; cursor:pointer; font-size: 1.2rem;">🗑️</button>
            </div>
            <h4>${lot.nom}</h4>
            <p>📦 ${lot.pieces} pièces</p>
            <div class="lot-footer">
                <span class="price">${lot.prix}€</span>
                <button class="btn-buy">Voir</button>
            </div>
        </div>
    `).join('');
}

function supprimerLot(idASupprimer) {
    if (confirm("Voulez-vous vraiment supprimer ce lot ?")) {
        // 1. Récupérer les lots existants
        let archives = JSON.parse(localStorage.getItem('babySwitch_lots')) || [];
        
        // 2. Filtrer pour garder tout SAUF celui qu'on veut supprimer
        archives = archives.filter(lot => lot.id !== idASupprimer);
        
        // 3. Sauvegarder la nouvelle liste
        localStorage.setItem('babySwitch_lots', JSON.stringify(archives));
        
        // 4. Mettre à jour l'affichage
        afficherLots();
    }
}