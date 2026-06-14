const express = require('express');
const router = express.Router();
const routeController = require('../controllers/routeController');

// Jalur untuk mengambil data (GET) -> http://localhost:3000/api/routes
router.get('/routes', routeController.getAllRoutes);

// Jalur untuk mengirim/menambah data (POST) -> http://localhost:3000/api/routes
router.post('/routes', routeController.createRoute);

module.exports = router;