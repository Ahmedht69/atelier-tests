// Faux mailer : écrit dans la console au lieu d'envoyer un e-mail
async function envoyer(destinataire, message) {
  console.log(`[mail] ${destinataire} : ${message}`);
}

module.exports = { envoyer };
