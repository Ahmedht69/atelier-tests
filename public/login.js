document.getElementById('formulaire').addEventListener('submit', async (e) => {
  e.preventDefault();
  const reponse = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
    }),
  });
  const corps = await reponse.json();
  document.getElementById('message').textContent = corps.message || corps.erreur;
});
