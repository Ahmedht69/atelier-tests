const { passerCommande } = require('../../src/commande');

describe('passerCommande()', () => {
  test('envoie un mail de confirmation', async () => {
    const mailer = { envoyer: jest.fn().mockResolvedValue() };
    const res = await passerCommande('alice@test.com', [{ prix: 30, quantite: 2 }], mailer);
    expect(res.total).toBe(60);
    expect(mailer.envoyer).toHaveBeenCalledWith('alice@test.com', 'Commande confirmée : 60 DH');
  });

  test('refuse un panier vide sans envoyer de mail', async () => {
    const mailer = { envoyer: jest.fn() };
    await expect(passerCommande('alice@test.com', [], mailer)).rejects.toThrow('panier vide');
    expect(mailer.envoyer).not.toHaveBeenCalled();
  });
});
