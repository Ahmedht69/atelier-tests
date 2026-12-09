const { Pool } = require('pg');

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || 'postgresql://test:test@localhost:5432/testdb',
});

async function trouverUtilisateur(id) {
  const { rows } = await pool.query(
    'SELECT id, nom, email FROM users WHERE id = $1',
    [id]
  );
  return rows[0];
}

module.exports = { pool, trouverUtilisateur };
