
const express = require('express');
const cors = require('cors');
const db = require('./database');  // Conexión SQLite

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/bathrooms', require('./routes/bathrooms'));
app.use('/api/clients', require('./routes/clients'));
app.use('/api/maintenances', require('./routes/maintenances'));
app.use('/api/invoices', require('./routes/invoices'));
app.use('/api/auth', require('./routes/auth'));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API de SanitarioPlus con SQLite funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
            