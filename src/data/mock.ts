export type ViewId = "vue" | "membres" | "offres" | "analyses";

export const hotels = [
  {
    id: "lumiere",
    nom: "Grand Hôtel Lumière",
    ville: "Paris",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2000&q=80",
  },
  {
    id: "azure",
    nom: "Villa Azure",
    ville: "Nice",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "alpin",
    nom: "Chalet Impérial",
    ville: "Chamonix",
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1200&q=80",
  },
];

export const kpis = [
  { id: "membres", label: "Membres actifs", valeur: 12847, suffix: "", delta: "+12,4 %", positif: true },
  { id: "points", label: "Points en circulation", valeur: 2.41, suffix: " M", delta: "+8,1 %", positif: true },
  { id: "engagement", label: "Taux d'engagement", valeur: 68, suffix: " %", delta: "+4,6 %", positif: true },
  { id: "ca", label: "CA récompenses", valeur: 184.2, suffix: " k€", delta: "-2,1 %", positif: false },
];

export const pointsParMois = [
  { mois: "Jan", emis: 142, echanges: 88 },
  { mois: "Fév", emis: 168, echanges: 102 },
  { mois: "Mar", emis: 155, echanges: 96 },
  { mois: "Avr", emis: 198, echanges: 124 },
  { mois: "Mai", emis: 221, echanges: 141 },
  { mois: "Juin", emis: 246, echanges: 168 },
  { mois: "Juil", emis: 312, echanges: 214 },
  { mois: "Août", emis: 338, echanges: 251 },
];

export const engagementSemaine = [
  { jour: "Lun", valeur: 62 },
  { jour: "Mar", valeur: 71 },
  { jour: "Mer", valeur: 58 },
  { jour: "Jeu", valeur: 84 },
  { jour: "Ven", valeur: 91 },
  { jour: "Sam", valeur: 97 },
  { jour: "Dim", valeur: 76 },
];

export const paliers = [
  { id: "voyageur", nom: "Voyageur", membres: 5396, part: 42, couleur: "#40E0D0", seuil: "0 pts" },
  { id: "signature", nom: "Signature", membres: 3983, part: 31, couleur: "#00BFFF", seuil: "2 500 pts" },
  { id: "prestige", nom: "Prestige", membres: 2441, part: 19, couleur: "#DEB887", seuil: "8 000 pts" },
  { id: "imperial", nom: "Impérial", membres: 1027, part: 8, couleur: "#FFA500", seuil: "20 000 pts" },
];

export const activites = [
  {
    id: 1,
    nom: "Camille Moreau",
    action: "a atteint le palier Prestige",
    points: "+1 240 pts",
    heure: "il y a 4 min",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 2,
    nom: "Antoine Lefèvre",
    action: "a échangé une nuit en suite",
    points: "-8 000 pts",
    heure: "il y a 12 min",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 3,
    nom: "Léa Dubois",
    action: "a profité du spa aurore",
    points: "-1 800 pts",
    heure: "il y a 28 min",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 4,
    nom: "Hugo Martin",
    action: "a cumulé un séjour week-end",
    points: "+2 160 pts",
    heure: "il y a 41 min",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 5,
    nom: "Sofia Bianchi",
    action: "a activé l'offre champagne",
    points: "-600 pts",
    heure: "il y a 1 h",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
];

export const membres = [
  {
    id: 1,
    nom: "Camille Moreau",
    palier: "Prestige",
    points: 12480,
    sejours: 18,
    ville: "Lyon",
    photo:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 2,
    nom: "Antoine Lefèvre",
    palier: "Impérial",
    points: 28640,
    sejours: 34,
    ville: "Paris",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 3,
    nom: "Léa Dubois",
    palier: "Signature",
    points: 5320,
    sejours: 9,
    ville: "Bordeaux",
    photo:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 4,
    nom: "Hugo Martin",
    palier: "Prestige",
    points: 9100,
    sejours: 14,
    ville: "Marseille",
    photo:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 5,
    nom: "Sofia Bianchi",
    palier: "Voyageur",
    points: 1840,
    sejours: 3,
    ville: "Nice",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 6,
    nom: "Julien Rousseau",
    palier: "Signature",
    points: 6740,
    sejours: 11,
    ville: "Toulouse",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
];

export const offres = [
  {
    id: 1,
    titre: "Nuit d'exception",
    sousTitre: "Suite panoramique offerte dès 5 séjours",
    reduction: "-100 %",
    points: "8 000 pts",
    statut: "Active",
    image:
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    titre: "Rituel spa aurore",
    sousTitre: "Soin signature 90 min pour le palier Prestige",
    reduction: "-50 %",
    points: "1 800 pts",
    statut: "Active",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    titre: "Table du chef",
    sousTitre: "Menu dégustation et accords vins",
    reduction: "-30 %",
    points: "2 400 pts",
    statut: "Planifiée",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    titre: "Évasion lagune",
    sousTitre: "Accès piscine infinie et cabana privée",
    reduction: "-40 %",
    points: "3 200 pts",
    statut: "Active",
    image:
      "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    titre: "Champagne à l'arrivée",
    sousTitre: "Magnum et pétales pour le palier Impérial",
    reduction: "Inclus",
    points: "600 pts",
    statut: "Active",
    image:
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    titre: "Week-end mer",
    sousTitre: "Surclassement automatique à Villa Azure",
    reduction: "-25 %",
    points: "4 500 pts",
    statut: "Brouillon",
    image:
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
  },
];

export const navItems: { id: ViewId; label: string }[] = [
  { id: "vue", label: "Tableau de bord" },
  { id: "membres", label: "Membres" },
  { id: "offres", label: "Offres" },
  { id: "analyses", label: "Analyses" },
];
