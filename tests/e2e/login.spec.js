const { test, expect } = require('@playwright/test');

test('connexion réussie', async ({ page }) => {
  await page.goto('/login.html');
  await page.getByLabel('Email').fill('alice@test.com');
  await page.getByLabel('Mot de passe').fill('secret123');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.locator('#message')).toHaveText('Bienvenue Alice');
});

test('mauvais mot de passe', async ({ page }) => {
  await page.goto('/login.html');
  await page.getByLabel('Email').fill('alice@test.com');
  await page.getByLabel('Mot de passe').fill('faux');
  await page.getByRole('button', { name: 'Se connecter' }).click();
  await expect(page.locator('#message')).toHaveText('identifiants invalides');
});
