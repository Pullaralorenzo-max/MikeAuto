/* ==========================================================================
   CATALOGUE DES PIÈCES MÉCANIQUES - MIKE AUTO
   --------------------------------------------------------------------------
   Chaque produit utilise une icône emoji (pas besoin de fichier image) afin
   que la boutique reste 100% autonome. Le champ `image` accepte aussi un
   chemin (ex: "image/frein.png") si vous souhaitez de vraies photos.
   ========================================================================== */

const CATEGORIES = [
    { id: "tous", nom: "Tout le catalogue", icone: "🛠️" },
    { id: "freinage", nom: "Freinage", icone: "🛑" },
    { id: "moteur", nom: "Moteur", icone: "⚙️" },
    { id: "filtration", nom: "Filtration", icone: "🧪" },
    { id: "distribution", nom: "Distribution", icone: "🔗" },
    { id: "suspension", nom: "Suspension", icone: "🌀" },
    { id: "electrique", nom: "Électrique", icone: "🔋" },
    { id: "echappement", nom: "Échappement", icone: "💨" },
    { id: "eclairage", nom: "Éclairage", icone: "💡" }
];

const PRODUITS = [
    {
        id: "frn-001",
        nom: "Plaquettes de frein avant",
        marque: "Brembo",
        categorie: "freinage",
        icone: "🛑",
        prix: 49.90,
        ancienPrix: 64.90,
        stock: 24,
        reference: "P 85 020",
        note: 4.8,
        description: "Jeu de 4 plaquettes de frein avant haute performance. Freinage progressif, faible production de poussière et durée de vie optimisée.",
        compatibilite: "VW Golf, Audi A3, Seat Leon (2012-2020)"
    },
    {
        id: "frn-002",
        nom: "Disques de frein ventilés (x2)",
        marque: "Bosch",
        categorie: "freinage",
        icone: "💿",
        prix: 89.00,
        ancienPrix: null,
        stock: 15,
        reference: "0 986 479 R31",
        note: 4.7,
        description: "Paire de disques de frein ventilés diamètre 312mm. Dissipation thermique optimale pour un freinage constant.",
        compatibilite: "BMW Série 1, Série 3 (2011-2019)"
    },
    {
        id: "frn-003",
        nom: "Liquide de frein DOT 4 - 1L",
        marque: "Motul",
        categorie: "freinage",
        icone: "🧴",
        prix: 12.50,
        ancienPrix: null,
        stock: 60,
        reference: "DOT4-1000",
        note: 4.9,
        description: "Liquide de frein synthétique DOT 4, point d'ébullition élevé. Idéal conduite sportive et usage intensif.",
        compatibilite: "Tous véhicules compatibles DOT 4 / DOT 3"
    },
    {
        id: "mot-001",
        nom: "Huile moteur 5W-30 - 5L",
        marque: "Castrol",
        categorie: "moteur",
        icone: "🛢️",
        prix: 38.90,
        ancienPrix: 45.00,
        stock: 40,
        reference: "EDGE-5W30-5L",
        note: 4.9,
        description: "Huile moteur 100% synthétique 5W-30. Protection maximale du moteur et réduction de la consommation de carburant.",
        compatibilite: "Moteurs essence et diesel récents (norme ACEA C3)"
    },
    {
        id: "mot-002",
        nom: "Bougies d'allumage iridium (x4)",
        marque: "NGK",
        categorie: "moteur",
        icone: "✨",
        prix: 32.00,
        ancienPrix: null,
        stock: 35,
        reference: "ILKAR7B11",
        note: 4.8,
        description: "Jeu de 4 bougies iridium longue durée. Démarrage facilité, combustion optimisée et économie de carburant.",
        compatibilite: "Toyota, Honda, Nissan (moteurs essence)"
    },
    {
        id: "mot-003",
        nom: "Pompe à eau + joint",
        marque: "SKF",
        categorie: "moteur",
        icone: "💧",
        prix: 54.90,
        ancienPrix: null,
        stock: 12,
        reference: "VKPC 81230",
        note: 4.6,
        description: "Pompe à eau avec joint d'étanchéité inclus. Refroidissement fiable du moteur, montage direct.",
        compatibilite: "VW, Audi, Skoda 1.6 / 2.0 TDI"
    },
    {
        id: "flt-001",
        nom: "Filtre à huile",
        marque: "Mann-Filter",
        categorie: "filtration",
        icone: "🧪",
        prix: 8.90,
        ancienPrix: null,
        stock: 80,
        reference: "W 712/94",
        note: 4.7,
        description: "Filtre à huile haute filtration. Protège le moteur des impuretés à chaque vidange.",
        compatibilite: "Large gamme essence/diesel - voir référence"
    },
    {
        id: "flt-002",
        nom: "Filtre à air sport",
        marque: "K&N",
        categorie: "filtration",
        icone: "🌬️",
        prix: 44.90,
        ancienPrix: 52.00,
        stock: 18,
        reference: "33-2865",
        note: 4.8,
        description: "Filtre à air performance lavable et réutilisable. Augmente le débit d'air et la longévité.",
        compatibilite: "Peugeot, Citroën, Renault (selon modèle)"
    },
    {
        id: "flt-003",
        nom: "Filtre habitacle anti-pollen",
        marque: "Mahle",
        categorie: "filtration",
        icone: "😷",
        prix: 14.50,
        ancienPrix: null,
        stock: 50,
        reference: "LA 230",
        note: 4.6,
        description: "Filtre d'habitacle à charbon actif. Air sain dans le véhicule, retient pollens et particules fines.",
        compatibilite: "Mercedes Classe A, B, C"
    },
    {
        id: "dst-001",
        nom: "Kit de distribution complet",
        marque: "Gates",
        categorie: "distribution",
        icone: "🔗",
        prix: 129.00,
        ancienPrix: 159.00,
        stock: 9,
        reference: "K015603XS",
        note: 4.9,
        description: "Kit de distribution avec courroie, galets tendeurs et galet enrouleur. Tout le nécessaire pour un remplacement complet.",
        compatibilite: "Renault, Dacia 1.5 dCi"
    },
    {
        id: "dst-002",
        nom: "Courroie d'accessoires",
        marque: "Continental",
        categorie: "distribution",
        icone: "➰",
        prix: 18.90,
        ancienPrix: null,
        stock: 30,
        reference: "6PK1733",
        note: 4.5,
        description: "Courroie striée multi-nervures entraînant l'alternateur et la climatisation. Résistante à l'usure.",
        compatibilite: "Multimarques - voir longueur 1733mm"
    },
    {
        id: "sus-001",
        nom: "Amortisseur arrière (x1)",
        marque: "Sachs",
        categorie: "suspension",
        icone: "🌀",
        prix: 67.90,
        ancienPrix: null,
        stock: 14,
        reference: "314 875",
        note: 4.7,
        description: "Amortisseur à gaz arrière. Confort de conduite et tenue de route restaurés.",
        compatibilite: "Ford Focus, Fiesta (2011-2018)"
    },
    {
        id: "sus-002",
        nom: "Rotule de direction",
        marque: "TRW",
        categorie: "suspension",
        icone: "🔩",
        prix: 21.90,
        ancienPrix: 27.50,
        stock: 22,
        reference: "JTE1024",
        note: 4.6,
        description: "Rotule axiale de direction. Direction précise et sécurité retrouvée.",
        compatibilite: "Opel Astra, Corsa"
    },
    {
        id: "elc-001",
        nom: "Batterie 12V 72Ah",
        marque: "Varta",
        categorie: "electrique",
        icone: "🔋",
        prix: 119.00,
        ancienPrix: 139.00,
        stock: 11,
        reference: "E43 - 572 409",
        note: 4.9,
        description: "Batterie de démarrage 72Ah / 680A. Démarrage fiable même par grand froid, longue durée de vie.",
        compatibilite: "Berlines et SUV essence/diesel"
    },
    {
        id: "elc-002",
        nom: "Alternateur 140A",
        marque: "Valeo",
        categorie: "electrique",
        icone: "⚡",
        prix: 189.00,
        ancienPrix: null,
        stock: 6,
        reference: "439558",
        note: 4.7,
        description: "Alternateur reconditionné 140A. Charge optimale de la batterie et alimentation de tous les équipements.",
        compatibilite: "VW Passat, Audi A4 (2.0 TDI)"
    },
    {
        id: "ech-001",
        nom: "Silencieux d'échappement arrière",
        marque: "Bosal",
        categorie: "echappement",
        icone: "💨",
        prix: 74.90,
        ancienPrix: null,
        stock: 8,
        reference: "145-705",
        note: 4.5,
        description: "Silencieux arrière en acier aluminié. Réduction sonore optimale et résistance à la corrosion.",
        compatibilite: "Renault Clio III, Modus"
    },
    {
        id: "ecl-001",
        nom: "Ampoules LED H7 (x2)",
        marque: "Philips",
        categorie: "eclairage",
        icone: "💡",
        prix: 39.90,
        ancienPrix: 49.90,
        stock: 27,
        reference: "X-tremeUltinon H7",
        note: 4.8,
        description: "Paire d'ampoules LED H7 lumière blanche éclatante. Visibilité accrue et look moderne.",
        compatibilite: "Véhicules équipés en H7"
    },
    {
        id: "ecl-002",
        nom: "Feu arrière complet",
        marque: "Magneti Marelli",
        categorie: "eclairage",
        icone: "🚨",
        prix: 58.00,
        ancienPrix: null,
        stock: 7,
        reference: "714098290",
        note: 4.4,
        description: "Bloc optique feu arrière droit. Remplacement direct, conforme homologation.",
        compatibilite: "Fiat 500 (2007-2015)"
    }
];

// Exposition globale pour les pages boutique.html et commande.html
window.PRODUITS = PRODUITS;
window.CATEGORIES = CATEGORIES;
