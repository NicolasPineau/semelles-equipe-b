import { produits, filtrerProduits, afficherProduits } from './catalogue.js';
import { calculerTotal, formaterPrix } from './panier.js';
import { lireAvis, enregistrerAvis, afficherAvis } from './avis.js';

const lignes = [];
const TVA = 0.2;
const listeProduits = document.querySelector('#liste-produits');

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
  const liste = document.querySelector('#lignes-panier');
  liste.replaceChildren();
  for (const ligne of lignes) {
    const li = document.createElement('li');
    li.textContent = `${ligne.nom} × ${ligne.quantite}`;
    liste.append(li);
  }
  const code = document.querySelector('#code-promo').value;
  document.querySelector('#total-panier').textContent = formaterPrix(calculerTotal(lignes, code));
}

document.querySelector('#recherche').addEventListener('input', (event) => {
  afficherProduits(filtrerProduits(produits, event.target.value), listeProduits, ajouterAuPanier);
});

document.querySelector('#code-promo').addEventListener('input', afficherPanier);

document.querySelector('#btn-commander').addEventListener('click', () => {
  if (lignes.length === 0) {
    return;
  }
  document.querySelector('#message').textContent = 'Merci ! Votre commande est enregistrée.';
  viderPanier();
});

document.querySelector('#form-avis').addEventListener('submit', (event) => {
  event.preventDefault();
  const formulaire = event.target;
  const avis = {
    pseudo: formulaire.pseudo.value,
    note: formulaire.note.value,
    texte: formulaire.texte.value,
  };
  afficherAvis(enregistrerAvis(avis), document.querySelector('#liste-avis'));
  formulaire.reset();
});

window.viderPanier = viderPanier;

afficherProduits(produits, listeProduits, ajouterAuPanier);
afficherAvis(lireAvis(), document.querySelector('#liste-avis'));
