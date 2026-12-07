// donnees.js - Liste complète des œuvres de Daniel CHARRIER
const oeuvres = [
    {
        id: 1,
        titre: "Africaine Peuls",
        fichier: "africaine-peuls-huile-sur-toile-70cmx-50-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "70cm x 50cm",
        prix: null,
        vendu: true
    },
    {
        id: 2,
        titre: "Africaine Peuple Himba",
        fichier: "africaine-peuple-himba-huile-sur-bois-40cmx30cm.jpg",
        technique: "Huile sur bois",
        dimensions: "40cm x 30cm",
        prix: null,
        vendu: true
    },
    {
        id: 3,
        titre: "Ange",
        fichier: "ange-huile-sur-toile-40cmx-30-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "40cm x 30cm",
        prix: null,
        vendu: true
    },
    {
        id: 4,
        titre: "Annecy le Vieux",
        fichier: "annecy-le-vieux-huile-sur-toile-65cmx45cm.jpg",
        technique: "Huile sur toile",
        dimensions: "65cm x 45cm",
        prix: 390,
        vendu: false
    },
    {
        id: 5,
        titre: "Aquarelle Bois Mort en Camargue",
        fichier: "aquarelle-bois-mort-en-camargue-40cmx-30cm.jpg",
        technique: "Aquarelle",
        dimensions: "40cm x 30cm",
        prix: null,
        vendu: true
    },
    {
        id: 6,
        titre: "Avenue Raymond Tezier",
        fichier: "avenue-raymond-tezier-huile-sur-toile-55cm-x40-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 40cm",
        prix: null,
        vendu: true
    },
    {
        id: 7,
        titre: "Bande de Chatons",
        fichier: "bande-de-chatons-huile-sur-toile-55cm-x-35-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 35cm",
        prix: null,
        vendu: true
    },
    {
        id: 8,
        titre: "Bataille de Trafalgar",
        fichier: "bataille-de-trafalgar-huile-sur-toile-1m20x90cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 90cm",
        prix: 1500,
        vendu: false
    },
    {
        id: 9,
        titre: "Belle Île en Mer",
        fichier: "belle-île-en-mer-huile-sur-toile-1m20x-50cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 50cm",
        prix: 1300,
        vendu: false
    },
    {
        id: 10,
        titre: "Bonneval sur Arc",
        fichier: "bonneval-sur-arc-huile-sur-toile-55cmx45cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: 350,
        vendu: false
    },
    {
        id: 11,
        titre: "Bébé Chat Main Coon",
        fichier: "bébé-chat-main-coon-huile-sur-toile-55cm-x-45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 12,
        titre: "Chalut en Islande",
        fichier: "chalut-en-islande-huile-sur-toile-55cmx-45cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: 230,
        vendu: false
    },
    {
        id: 13,
        titre: "Chasseur Thaï",
        fichier: "chasseur-thaï-huile-sur-toile-55cmx-45cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 14,
        titre: "Chasseurs dans la Savane",
        fichier: "chasseurs-dans-la-savane-huile-sur-toile-60-cm-x-40-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "60cm x 40cm",
        prix: null,
        vendu: true
    },
    {
        id: 15,
        titre: "Chats Chromatiques",
        fichier: "chats-chromatiques-huile-sur-toile-sur-toile-1mx50cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m x 50cm",
        prix: 700,
        vendu: false
    },
    {
        id: 16,
        titre: "Cheval Mustang",
        fichier: "cheval-mustang-huile-sur-toile-65cm-x45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "65cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 17,
        titre: "Combat de Bébé Tigre de Sibérie",
        fichier: "combat-de-bébé-tigre-de-sibérie-huile-sur-toile-1m20-x-90-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 90cm",
        prix: 1480,
        vendu: false
    },
    {
        id: 18,
        titre: "Coquelicot",
        fichier: "coquelicot-huile-sur-toile-55cmx-45cm.JPG",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 19,
        titre: "Coucher de Soleil Afrique du Sud",
        fichier: "coucher-de-soleil-afique-du-sud-huile-sur-toile-1m20-x-50cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 50cm",
        prix: null,
        vendu: true
    },
    {
        id: 20,
        titre: "Coucher de Soleil sur la Barque",
        fichier: "coucher-de-soleil-sur-la-barque-45cmx-30-cm.JPG",
        technique: "Huile sur toile",
        dimensions: "45cm x 30cm",
        prix: 140,
        vendu: false
    },
    {
        id: 21,
        titre: "Coucher de Soleil sur Parc à Huîtres",
        fichier: "coucher-de-soleil-sur-parc-a-huitre-huile-sur-toile-45cm-x-35cm.jpg",
        technique: "Huile sur toile",
        dimensions: "45cm x 35cm",
        prix: null,
        vendu: true
    },
    {
        id: 22,
        titre: "Enfant Thaï",
        fichier: "enfant--thaï-huile-sur-toile-55cm-x45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 23,
        titre: "Enfant",
        fichier: "enfant-huile-sur-papier-marouflé-35-cm-x-25-cm.jpg",
        technique: "Huile sur papier marouflé",
        dimensions: "35cm x 25cm",
        prix: null,
        vendu: true
    },
    {
        id: 24,
        titre: "Indou et l'Enfant",
        fichier: "indou-et-l-enfant-huile-sur-toile-1m-x-80-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m x 80cm",
        prix: null,
        vendu: true
    },
    {
        id: 25,
        titre: "Jeune Femme Birmane",
        fichier: "jeune-femme-birmane-huile-sur-toile-1m20-x-90-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 90cm",
        prix: null,
        vendu: true
    },
    {
        id: 26,
        titre: "Jeune Fille Birmane",
        fichier: "jeune-fille-birmane-huile-sur-toile-65-cm-x-45-cm.JPG",
        technique: "Huile sur toile",
        dimensions: "65cm x 45cm",
        prix: 380,
        vendu: false
    },
    {
        id: 27,
        titre: "L'Arbre de la Vie",
        fichier: "l'arbre-de-la-vie-huile-sur-toile-1mx1m.JPG",
        technique: "Huile sur toile",
        dimensions: "1m x 1m",
        prix: null,
        vendu: true
    },
    {
        id: 28,
        titre: "L'Enfant et le Perroquet",
        fichier: "l'enfant-et-le-perroquet-huile-sur-toile-55cm-x-45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 29,
        titre: "L'Église St Bruno de Voiron",
        fichier: "l'église-st-bruno-de-voiron-huile-sur-toile-1m20-x-90-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 90cm",
        prix: null,
        vendu: true
    },
    {
        id: 30,
        titre: "L'Arbre de la Vie 2",
        fichier: "l-arbre-de-la-vie-2-huile-sur-toile-1m-x-1m.JPG",
        technique: "Huile sur toile",
        dimensions: "1m x 1m",
        prix: null,
        vendu: true
    },
    {
    
        id: 31,
        titre: "La Boudhiste",
        fichier: "la-boudhiste-huile-sur-toile-9o-cm-x-70cm.jpg",
        technique: "Huile sur toile",
        dimensions: "90cm x 70cm",
        prix: "Réservé",
        vendu: false 
    },
    {
        id: 32,
        titre: "La Liberté Guidant le Peuple",
        fichier: "la-liberté-guidant-le-peuple-huile-sur-toile-1m20-x-1m.JPG",
        technique: "Huile sur toile",
        dimensions: "1m20 x 1m",
        prix: 1490,
        vendu: false
    },
    {
        id: 33,
        titre: "La Porteuse de Bois Thaï",
        fichier: "la-porteuse-de-bois-thai-huile-sur-toile-55-cm-x-45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 34,
        titre: "La Puissance du Regard",
        featured: true,
        fichier: "la-puissance-du-regard-huile-sur-toile-90-x-60-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "90cm x 60cm",
        prix: 650,
        vendu: false
    },
    {
        id: 35,
        titre: "La Rûchère St Pierre de Chartreuse",
        fichier: "la-rûchère-st-pierre-de-chartreuse-huile-sur-bois-80-cm-x-40-cm.JPG",
        technique: "Huile sur bois",
        dimensions: "80cm x 40cm",
        prix: 500,
        vendu: false
    },
    {
        id: 36,
        titre: "Le Buveur de Thé",
        fichier: "le-buveur-de-thé-huile-sur-toile-45-cm-x-35-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "45cm x 35cm",
        prix: null,
        vendu: true
    },
    {
        id: 37,
        titre: "Le Chalut",
        fichier: "le-chalut-huile-sur-tile-45cm-x-30-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "45cm x 30cm",
        prix: null,
        vendu: true
    },
    {
        id: 38,
        titre: "Le Mont Aiguille (Triève)",
        fichier: "le-mont-aiguille-(-triéve-)-huile-sur-toile-65-cm-x-55cm.jpg",
        technique: "Huile sur toile",
        dimensions: "65cm x 55cm",
        prix: null,
        vendu: true
    },
    {
        id: 39,
        titre: "Le Pêcheur de Crevettes",
        fichier: "le-pecheur-de-crevettes-huile-sur-toile-72-cm-x-50-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "72cm x 50cm",
        prix: 550,
        vendu: false
    },
    {
        id: 40,
        titre: "Le Phare",
        fichier: "le-phare-huile-sur-toile-50cm-x-50-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "50cm x 50cm",
        prix: null,
        vendu: true
    },
    {
        id: 41,
        titre: "Le Vieil Indien et le Loup",
        fichier: "le-viel-indien-et-le-loup-1-m-x80-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m x 80cm",
        prix: 800,
        vendu: false
    },
    {
        id: 42,
        titre: "Le Vieux Texan",
        fichier: "le-vieux-texan-huile-sur-toile-45cm-x-35-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "45cm x 35cm",
        prix: 290,
        vendu: false
    },
    {
        id: 43,
        titre: "Les Rizières (Thaïlande)",
        fichier: "les-rizières-(-thaïlande)-huile-sur-toile-1m20x-1-m.jpg",
        technique: "Huile sur toile",
        dimensions: "1m20 x 1m",
        prix: null,
        vendu: true
    },
    {
        id: 44,
        titre: "Maréchal Ferrant",
        fichier: "maréchal-férrant-huile-sur-toile-55cm-45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 45,
        titre: "Mystic",
        featured: true,
        fichier: "mystic-huile-sur-toile-1m60-x-1m40.jpg",
        technique: "Huile sur toile",
        dimensions: "1m60 x 1m40",
        prix: 2000,
        vendu: false
    },
    {
        id: 46,
        titre: "Pas si Fragile",
        fichier: "pas-si-fragile-huile-sur-toile-120-cmx80-cm.JPG",
        technique: "Huile sur toile",
        dimensions: "120cm x 80cm",
        prix: null,
        vendu: true
    },
    {
        id: 47,
        titre: "Perspective d'Éléphants",
        fichier: "perspective-d'éléphants-huile-sur-toile-1m-x-80-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m x 80cm",
        prix: null,
        vendu: true
    },
    {
        id: 48,
        titre: "Plénitude au Clair de Lune",
        fichier: "pleinitude-au-clair-de-lune-huile-sur-toile-55cm-x-35-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 35cm",
        prix: null,
        vendu: true
    },
    {
        id: 49,
        titre: "Péruvienne et son Enfant",
        fichier: "péruvienne-et-son-enfant-huile-sur-toile-55-cm-x-45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 50,
        titre: "Reconstruction",
        fichier: "reconstruction-huile-sur-toile-1mx1m.JPG",
        technique: "Huile sur toile",
        dimensions: "1m x 1m",
        prix: 399,
        vendu: false
    },
    {
        id: 51,
        titre: "Rocher des Proscrits (Jersey)",
        fichier: "rocher-des-proscrits-(jersey)-huile-sur-toile-65-cm-x45-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "65cm x 45cm",
        prix: null,
        vendu: true
    },
    {
        id: 52,
        titre: "Rêve",
        fichier: "rêve-huile-sur-toile--65cmx-50cm.JPG",
        technique: "Huile sur toile",
        dimensions: "65cm x 50cm",
        prix: null,
        vendu: true
    },
    {
        id: 53,
        titre: "Rêverie",
        fichier: "rêverie--huile-sur-toile-55cm-x-45cm.JPG",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: 300,
        vendu: false
    },
    {
        id: 54,
        titre: "Rêverie au Clair de Lune",
        featured: true,
        fichier: "rêverie-au-clair-de-lune-huile-sur-toile-55cm-x35-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 35cm",
        prix: 240,
        vendu: false
    },
    {
        id: 55,
        titre: "Sensualité",
        fichier: "sensualitè-huile-sur-toile-90-cmx-60cm.JPG",
        technique: "Huile sur toile",
        dimensions: "90cm x 60cm",
        prix: null,
        vendu: true
    },
    {
        id: 56,
        titre: "Solitude",
        featured: true,
        fichier: "solitude-huile-sur-toile-72cm-x-50cm.JPG",
        technique: "Huile sur toile",
        dimensions: "72cm x 50cm",
        prix: 350,
        vendu: false
    },
    {
        id: 57,
        titre: "Sérénité",
        fichier: "sérénité-huile-sur-toile-1mx80-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "1m x 80cm",
        prix: 890,
        vendu: false
    },
    {
        id: 58,
        titre: "Touareg",
        fichier: "touareg-huile-sur-toile-55cm-x-45cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 45cm",
        prix: 250,
        vendu: false
    },
    {
        id: 59,
        titre: "Transat Vendée Globe",
        fichier: "transat-vendée-globe-huile-sur-toile-55cm-x40-cm.jpg",
        technique: "Huile sur toile",
        dimensions: "55cm x 40cm",
        prix: null,
        vendu: true
    },
    {
        id: 60,
        titre: "Transmigration",
        fichier: "transmigration-hujlesur-toile-160x140.JPG",
        technique: "Huile sur toile",
        dimensions: "160cm x 140cm",
        prix: 2100,
        vendu: false
    },
    {
        id: 61,
        titre: "Une Fin de Loup",
        fichier: "une-fin-de-loup-huile-sur-toile-115cmx80cm.JPG",
        technique: "Huile sur toile",
        dimensions: "115cm x 80cm",
        prix: 890,
        vendu: false
    }
];
