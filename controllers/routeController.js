const pool = require('../db');
const { z } = require('zod');

// Skema Validasi Zod
const routeSchema = z.object({
  nama_rute: z.string({ required_error: "Nama rute wajib diisi" }).min(5, "Nama rute minimal 5 karakter"),
  titik_awal: z.string({ required_error: "Titik awal wajib diisi" }).min(3, "Titik awal minimal 3 karakter"),
  titik_akhir: z.string({ required_error: "Titik akhir wajib diisi" }).min(3, "Titik akhir minimal 3 karakter")
});

// FUNGSI GET
const getAllRoutes = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM routes ORDER BY id ASC');
    return res.status(200).json({
      success: true,
      message: 'Berhasil mengambil semua data rute',
      data: result.rows
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil data dari database',
      error: error.message
    });
  }
};

// FUNGSI POST
const createRoute = async (req, res) => {
  try {
    // Validasi Body Request menggunakan Zod
    const validatedData = routeSchema.parse(req.body);
    const { nama_rute, titik_awal, titik_akhir } = validatedData;

    const queryText = 'INSERT INTO routes (nama_rute, titik_awal, titik_akhir) VALUES ($1, $2, $3) RETURNING *';
    const values = [nama_rute, titik_awal, titik_akhir];
    const result = await pool.query(queryText, values);

    return res.status(201).json({
      success: true,
      message: 'Rute baru berhasil ditambahkan!',
      data: result.rows[0]
    });
  } catch (error) {
    // Jika eror adalah bentukan kegagalan Zod Validation
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        message: 'Gagal menambahkan data rute. Input tidak valid!',
        errors: error.errors.map(err => ({ field: err.path[0], message: err.message }))
      });
    }

    return res.status(500).json({
      success: false,
      message: 'Gagal menambahkan data ke database',
      error: error.message
    });
  }
};

module.exports = {
  getAllRoutes,
  createRoute
};