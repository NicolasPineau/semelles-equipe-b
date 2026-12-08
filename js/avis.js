const CLE_STOCKAGE = 'avis';

export function lireAvis() {
  return JSON.parse(localStorage.getItem(CLE_STOCKAGE) ?? '[]');
}

export function enregistrerAvis(avis) {
  const tous = [...lireAvis(), avis];
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(tous));
  return tous;
}

export function afficherAvis(tous, conteneur) {
  conteneur.innerHTML = tous
    .map((avis) => `<li><strong>${avis.pseudo}</strong> (${avis.note}/5) : ${avis.texte}</li>`)
    .join('');
}
