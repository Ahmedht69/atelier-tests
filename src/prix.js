// Calcule le total d'un panier : [{ prix, quantite }]
function calculerTotal(articles) {
  return articles.reduce((total, a) => total + a.prix * a.quantite, 0);
}

// Applique une remise en pourcentage
function appliquerRemise(montant, pourcentage) {
  if (pourcentage < 0 || pourcentage > 100) {
    throw new Error('remise invalide');
  }
  return montant * (1 - pourcentage / 100);
}

module.exports = { calculerTotal, appliquerRemise };
