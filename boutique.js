/* ==========================================================================
   LOGIQUE BOUTIQUE - MIKE AUTO PIÈCES
   --------------------------------------------------------------------------
   Gère : rendu du catalogue, recherche, filtres, tri, panier (localStorage),
   tiroir panier, fiche produit (modale) et synchronisation du compteur.
   Ce fichier est partagé par boutique.html et commande.html.
   ========================================================================== */

const PANIER_KEY = "mikeauto_panier";

/* ----------------------------- Utilitaires ------------------------------ */
function formatPrix(valeur) {
    return valeur.toFixed(2).replace(".", ",") + " €";
}

function getPanier() {
    try {
        return JSON.parse(localStorage.getItem(PANIER_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function setPanier(panier) {
    localStorage.setItem(PANIER_KEY, JSON.stringify(panier));
    majCompteurPanier();
}

function trouverProduit(id) {
    return (window.PRODUITS || []).find(p => p.id === id);
}

function totalArticles(panier) {
    return panier.reduce((somme, item) => somme + item.qte, 0);
}

function totalPrix(panier) {
    return panier.reduce((somme, item) => {
        const produit = trouverProduit(item.id);
        return produit ? somme + produit.prix * item.qte : somme;
    }, 0);
}

/* --------------------------- Gestion du panier -------------------------- */
function ajouterAuPanier(id, qte = 1) {
    const panier = getPanier();
    const existant = panier.find(item => item.id === id);
    const produit = trouverProduit(id);
    if (!produit) return;

    if (existant) {
        existant.qte = Math.min(existant.qte + qte, produit.stock);
    } else {
        panier.push({ id, qte: Math.min(qte, produit.stock) });
    }
    setPanier(panier);
    afficherTiroir();
    notifier(`${produit.nom} ajouté au panier`);
}

function modifierQuantite(id, delta) {
    const panier = getPanier();
    const item = panier.find(i => i.id === id);
    const produit = trouverProduit(id);
    if (!item || !produit) return;

    item.qte += delta;
    if (item.qte <= 0) {
        retirerDuPanier(id);
        return;
    }
    item.qte = Math.min(item.qte, produit.stock);
    setPanier(panier);
    rendrePanier();
}

function retirerDuPanier(id) {
    const panier = getPanier().filter(item => item.id !== id);
    setPanier(panier);
    rendrePanier();
}

function viderPanier() {
    setPanier([]);
    rendrePanier();
}

/* ------------------------ Compteur & notifications ---------------------- */
function majCompteurPanier() {
    const count = totalArticles(getPanier());
    document.querySelectorAll("[data-panier-count]").forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? "flex" : "none";
    });
}

function notifier(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.textContent = "✓ " + message;
    toast.classList.add("toast-show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("toast-show"), 2200);
}

/* ----------------------------- Carte produit --------------------------- */
function carteProduitHTML(p) {
    const promo = p.ancienPrix
        ? `<span class="badge-promo">PROMO</span>`
        : "";
    const ancien = p.ancienPrix
        ? `<span class="prix-ancien">${formatPrix(p.ancienPrix)}</span>`
        : "";
    const stockTxt = p.stock > 0
        ? `<span class="stock-ok">En stock (${p.stock})</span>`
        : `<span class="stock-ko">Rupture</span>`;

    return `
    <div class="produit-card">
        <div class="produit-img" onclick="ouvrirFiche('${p.id}')">
            ${promo}
            <span class="produit-icone">${p.icone}</span>
        </div>
        <div class="produit-body">
            <span class="produit-marque">${p.marque}</span>
            <h3 class="produit-nom" onclick="ouvrirFiche('${p.id}')">${p.nom}</h3>
            <div class="produit-note">⭐ ${p.note.toFixed(1)} <span class="ref">Réf. ${p.reference}</span></div>
            ${stockTxt}
            <div class="produit-footer">
                <div class="prix-bloc">
                    ${ancien}
                    <span class="prix">${formatPrix(p.prix)}</span>
                </div>
                <button class="btn-ajout" ${p.stock === 0 ? "disabled" : ""} onclick="ajouterAuPanier('${p.id}')">
                    Ajouter
                </button>
            </div>
        </div>
    </div>`;
}

/* ------------------------- Rendu de la grille --------------------------- */
let filtreCategorie = "tous";
let termeRecherche = "";
let triActif = "defaut";

function appliquerFiltres() {
    let liste = [...(window.PRODUITS || [])];

    if (filtreCategorie !== "tous") {
        liste = liste.filter(p => p.categorie === filtreCategorie);
    }
    if (termeRecherche.trim()) {
        const t = termeRecherche.toLowerCase();
        liste = liste.filter(p =>
            p.nom.toLowerCase().includes(t) ||
            p.marque.toLowerCase().includes(t) ||
            p.reference.toLowerCase().includes(t) ||
            (p.compatibilite || "").toLowerCase().includes(t)
        );
    }
    switch (triActif) {
        case "prix-asc": liste.sort((a, b) => a.prix - b.prix); break;
        case "prix-desc": liste.sort((a, b) => b.prix - a.prix); break;
        case "note": liste.sort((a, b) => b.note - a.note); break;
        default: break;
    }
    return liste;
}

function rendreCatalogue() {
    const grille = document.getElementById("grille-produits");
    if (!grille) return;
    const liste = appliquerFiltres();

    document.getElementById("compteur-resultats").textContent =
        `${liste.length} pièce(s) trouvée(s)`;

    if (liste.length === 0) {
        grille.innerHTML = `<p class="aucun-resultat">Aucune pièce ne correspond à votre recherche. 🔍</p>`;
        return;
    }
    grille.innerHTML = liste.map(carteProduitHTML).join("");
}

function rendreFiltres() {
    const conteneur = document.getElementById("filtres-categories");
    if (!conteneur) return;
    conteneur.innerHTML = (window.CATEGORIES || []).map(c => `
        <button class="chip-filtre ${c.id === filtreCategorie ? "actif" : ""}"
                onclick="choisirCategorie('${c.id}')">
            ${c.icone} ${c.nom}
        </button>
    `).join("");
}

function choisirCategorie(id) {
    filtreCategorie = id;
    rendreFiltres();
    rendreCatalogue();
}

/* ----------------------------- Fiche produit --------------------------- */
function ouvrirFiche(id) {
    const p = trouverProduit(id);
    if (!p) return;
    const modale = document.getElementById("fiche-produit");
    const ancien = p.ancienPrix ? `<span class="prix-ancien">${formatPrix(p.ancienPrix)}</span>` : "";

    document.getElementById("fiche-contenu").innerHTML = `
        <div class="fiche-grid">
            <div class="fiche-img"><span class="produit-icone-xl">${p.icone}</span></div>
            <div class="fiche-infos">
                <span class="produit-marque">${p.marque}</span>
                <h2>${p.nom}</h2>
                <div class="produit-note">⭐ ${p.note.toFixed(1)} • Réf. ${p.reference}</div>
                <p class="fiche-desc">${p.description}</p>
                <p class="fiche-compat"><strong>Compatibilité :</strong> ${p.compatibilite}</p>
                <div class="fiche-prix">${ancien}<span class="prix">${formatPrix(p.prix)}</span></div>
                <p class="${p.stock > 0 ? "stock-ok" : "stock-ko"}">
                    ${p.stock > 0 ? `En stock (${p.stock} disponibles)` : "Rupture de stock"}
                </p>
                <button class="btn-ajout grand" ${p.stock === 0 ? "disabled" : ""}
                        onclick="ajouterAuPanier('${p.id}'); fermerFiche();">
                    🛒 Ajouter au panier
                </button>
            </div>
        </div>`;
    modale.style.display = "flex";
}

function fermerFiche() {
    const modale = document.getElementById("fiche-produit");
    if (modale) modale.style.display = "none";
}

/* ----------------------------- Tiroir panier --------------------------- */
function afficherTiroir() {
    const tiroir = document.getElementById("tiroir-panier");
    if (!tiroir) return;
    tiroir.classList.add("ouvert");
    document.getElementById("overlay-panier").classList.add("visible");
    rendrePanier();
}

function masquerTiroir() {
    const tiroir = document.getElementById("tiroir-panier");
    if (!tiroir) return;
    tiroir.classList.remove("ouvert");
    document.getElementById("overlay-panier").classList.remove("visible");
}

function lignePanierHTML(item) {
    const p = trouverProduit(item.id);
    if (!p) return "";
    return `
    <div class="ligne-panier">
        <span class="ligne-icone">${p.icone}</span>
        <div class="ligne-infos">
            <p class="ligne-nom">${p.nom}</p>
            <span class="ligne-prix">${formatPrix(p.prix)}</span>
        </div>
        <div class="ligne-qte">
            <button onclick="modifierQuantite('${p.id}', -1)">−</button>
            <span>${item.qte}</span>
            <button onclick="modifierQuantite('${p.id}', 1)">+</button>
        </div>
        <button class="ligne-suppr" title="Retirer" onclick="retirerDuPanier('${p.id}')">🗑️</button>
    </div>`;
}

function rendrePanier() {
    const panier = getPanier();

    // Tiroir (boutique)
    const corps = document.getElementById("corps-panier");
    if (corps) {
        if (panier.length === 0) {
            corps.innerHTML = `<p class="panier-vide">Votre panier est vide. 🛒</p>`;
        } else {
            corps.innerHTML = panier.map(lignePanierHTML).join("");
        }
        const totEl = document.getElementById("total-panier");
        if (totEl) totEl.textContent = formatPrix(totalPrix(panier));
    }

    // Récapitulatif (page commande)
    const recap = document.getElementById("recap-commande");
    if (recap) {
        if (panier.length === 0) {
            recap.innerHTML = `<p class="panier-vide">Votre panier est vide.</p>`;
        } else {
            recap.innerHTML = panier.map(lignePanierHTML).join("");
        }
        const recapTotal = document.getElementById("recap-total");
        if (recapTotal) recapTotal.textContent = formatPrix(totalPrix(panier));
    }

    majCompteurPanier();
}

/* ------------------------------ Recherche ------------------------------ */
function initRecherche() {
    const input = document.getElementById("recherche-input");
    if (input) {
        input.addEventListener("input", (e) => {
            termeRecherche = e.target.value;
            rendreCatalogue();
        });
    }
    const tri = document.getElementById("tri-select");
    if (tri) {
        tri.addEventListener("change", (e) => {
            triActif = e.target.value;
            rendreCatalogue();
        });
    }
}

/* ----------------------- Initialisation des pages ---------------------- */
document.addEventListener("DOMContentLoaded", () => {
    // Page boutique
    if (document.getElementById("grille-produits")) {
        rendreFiltres();
        rendreCatalogue();
        initRecherche();
    }
    // Toujours synchroniser compteur + panier
    rendrePanier();

    // Fermeture des modales en cliquant à l'extérieur
    window.addEventListener("click", (event) => {
        const fiche = document.getElementById("fiche-produit");
        if (event.target === fiche) fermerFiche();
    });
});
