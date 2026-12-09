const { calculerTotal, appliquerRemise } = require('../../src/prix');

describe('prix', () => {
  test('calcule le total du panier', () => {
    const panier = [{ prix: 100, quantite: 2 }, { prix: 50, quantite: 1 }];
    expect(calculerTotal(panier)).toBe(250);
  });

  test('un panier vide vaut 0', () => {
    expect(calculerTotal([])).toBe(0);
  });

  test('applique une remise de 20 %', () => {
    expect(appliquerRemise(200, 20)).toBe(160);
  });

  test('refuse une remise hors de 0-100', () => {
    expect(() => appliquerRemise(200, 120)).toThrow('remise invalide');
  });
});
