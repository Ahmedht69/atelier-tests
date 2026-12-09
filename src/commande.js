const { calculerTotal } = require('./prix');

// Le mailer est injecté pour pouvoir être remplacé par un mock dans les tests
async function passerCommande(email, articles, mailer) {
  if (articles.length === 0) {
    throw new Error('panier vide');
  }
  const total = calculerTotal(articles);
  await mailer.envoyer(email, `Commande confirmée : ${total} DH`);
  return { email, total };
}

module.exports = { passerCommande };
