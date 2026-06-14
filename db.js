const { Pool } = require('pg');

// Kita langsung pecah konfigurasinya per baris agar tidak ada eror patah kalimat
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Tes koneksi saat server dinyalakan
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Gagal terhubung ke database Supabase:', err.stack);
  }
  console.log('Koneksi ke database Supabase BERHASIL terhubung!');
  release();
});

module.exports = pool;