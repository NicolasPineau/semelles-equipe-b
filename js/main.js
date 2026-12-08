import { produits, filtrerProduits, afficherProduits } from './catalogue.js';
import { calculerTotal, formaterPrix } from './panier.js';

const lignes = [];
const TVA = 0.2;
const listeProduits = document.querySelector('#listeProduits');

function ajouterAuPanier(produit) {
  const ligne = lignes.find((l) => l.id === produit.id);
  if (ligne) {
    ligne.quantite++;
  } else {
    lignes.push({ ...produit, quantite: 1 });
  }
  console.log('panier', lignes);
  afficherPanier();
}

function viderPanier() {
  lignes.length = 0;
  afficherPanier();
}

function afficherPanier() {
  const liste = document.querySelector('#lignesPanier');
  liste.replaceChildren();
  for (const ligne of lignes) {
    const li = document.createElement('li');
    li.textContent = `${ligne.nom} × ${ligne.quantite}`;
    liste.append(li);
  }
  const code = document.querySelector('#codePromo').value;
  document.querySelector('#totalPanier').textContent = formaterPrix(calculerTotal(lignes, code));
}

document.querySelector('#recherche').addEventListener('input', (event) => {
  afficherProduits(filtrerProduits(produits, event.target.value), listeProduits, ajouterAuPanier);
});

document.querySelector('#codePromo').addEventListener('input', afficherPanier);

document.querySelector('#btnCommander').addEventListener('click', () => {
  if (lignes.length === 0) {
    return;
  }
  document.querySelector('#message').textContent = 'Merci ! Votre commande est enregistrée.';
  viderPanier();
});

window.viderPanier = viderPanier;

afficherProduits(produits, listeProduits, ajouterAuPanier);
