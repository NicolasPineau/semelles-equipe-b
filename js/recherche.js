const URL_RECHERCHE = 'https://api.cherchetout.example/v1/recherche';

export async function rechercherPartout(texte) {
  const resultats = [];
  let page = 1;
  let pageSuivante = true;
  while (pageSuivante) {
    const reponse = await fetch(`${URL_RECHERCHE}?q=${texte}&page=${page}`);
    const donnees = await reponse.json();
    resultats.push(...donnees.resultats);
    pageSuivante = donnees.pageSuivante !== null;
    page++;
  }
  return resultats;
}
