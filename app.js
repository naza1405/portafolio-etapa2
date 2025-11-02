const express = require('express');
const app = express();
const PORT = 3000;

// Importación de rutas
const mainRoutes = require('./src/routes/mainRoutes.js');
const portfolioRoutes = require('./src/routes/portfolioRoutes.js');
const adminRoutes = require('./src/routes/adminRoutes.js');
const authRoutes = require('./src/routes/authRoutes.js');

// Middleware
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/', mainRoutes);
app.use('/', portfolioRoutes);
app.use('/', adminRoutes);
app.use('/', authRoutes);

// Servidor
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
