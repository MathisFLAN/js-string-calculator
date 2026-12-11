// expect : permet de vérifier un résultat ; it : déclare un test.
import { expect, it } from 'vitest';
// La fonction testée.
import { add } from '../src/main.js';

// ---------- Étape 1 : 0, 1 ou 2 nombres ----------

// Une chaîne vide ne contient aucun nombre : la somme vaut 0.
it('returns 0 for an empty string', () => {
  expect(add('')).toBe(0);
})

// Un seul nombre : la fonction renvoie ce nombre.
it('returns the number for a single number', () => {
  expect(add('1')).toBe(1);
})

// Deux nombres séparés par une virgule : 1 + 2 = 3.
it('returns the sum of two numbers', () => {
  expect(add('1,2')).toBe(3);
})

// ---------- Étape 2 : une infinité de nombres ----------

// N'importe quelle quantité de nombres : 1 + 2 + 3 + 4 + 5 = 15.
it('returns the sum of an unknown amount of numbers', () => {
  expect(add('1,2,3,4,5')).toBe(15);
})

// ---------- Étape 3 : retour à la ligne comme séparateur ----------

// « \n » (retour à la ligne) fonctionne comme une virgule : 1 + 2 + 3 = 6.
it('accepts new lines as separators', () => {
  expect(add('1\n2,3')).toBe(6);
})

// ---------- Étape 4 : séparateur personnalisé ----------

// L'en-tête « //;\n » choisit « ; » comme séparateur, puis 1 + 2 = 3.
it('accepts a custom separator', () => {
  expect(add('//;\n1;2')).toBe(3);
})

// ---------- Étape 5 : nombre négatif interdit ----------

// Un nombre négatif doit lever une exception qui le cite.
// On passe une fonction fléchée () => add(...) à expect, pour que
// Vitest puisse attraper l'erreur au lieu que le test plante.
it('throws an exception for a negative number', () => {
  expect(() => add('1,-2')).toThrow('Negatives not allowed. -2');
})

// ---------- Étape 6 : tous les négatifs dans le message ----------

// Avec plusieurs négatifs, le message doit tous les afficher.
it('shows all negative numbers in the exception message', () => {
  expect(() => add('-1,2,-3')).toThrow('Negatives not allowed. -1, -3');
})

// ---------- Étape 7 : nombres > 1000 ignorés ----------

// 1002 est plus grand que 1000 donc ignoré : 1 + 2 = 3.
it('ignores numbers bigger than 1000', () => {
  expect(add('1\n2,1002')).toBe(3);
})

// Cas limite : 1000 n'est pas STRICTEMENT plus grand que 1000, il est gardé.
it('keeps 1000 because only numbers strictly bigger than 1000 are ignored', () => {
  expect(add('1000,2')).toBe(1002);
})
