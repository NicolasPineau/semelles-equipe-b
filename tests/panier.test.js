import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculerTotal, formaterPrix } from '../js/panier.js';

const lignes = [{ id: 1, nom: 'Basket Nuage', prix: 50, quantite: 2 }];

test('Le total sans code promo', () => {
  assert.equal(calculerTotal(lignes, ''), 100);
});

test('Le code fidele10 donne 10 % de remise', () => {
  assert.equal(calculerTotal(lignes, 'fidele10'), 90);
});

test('Le code est sensible à la casse', () => {
  assert.equal(calculerTotal(lignes, 'FIDELE10'), 100);
});

test('Un code inconnu ne change rien', () => {
  assert.equal(calculerTotal(lignes, 'NOEL50'), 100);
});

test('Le prix est affiché à la française', () => {
  assert.equal(formaterPrix(12.5), '12,50 €');
});
