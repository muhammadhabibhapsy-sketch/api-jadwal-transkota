const express = require('express');
const app = express();
require('dotenv').config();

// 1. Wajib di atas agar Express bisa membaca JSON body dari Thunder Client
app.use(express.json());

// 2. Import rute jalan
const transportationRoutes = require('./routes/routeRoutes');

// 3. Pasang rute jalan dengan awalan /api
app.use('/api', transportationRoutes);

// 4. Halaman utama pembuka
app.get('/', (req, res) => {
  res.send('Selamat datang di API Sistem Jadwal Transportasi Kota yang Terstruktur!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server terstruktur kamu menyala di http://localhost:${PORT}`);
});