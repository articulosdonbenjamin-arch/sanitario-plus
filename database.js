
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Ruta al archivo de base de datos
const dbPath = path.join(__dirname, 'sanitario.db');

// Crear conexión a la base de datos
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con la base de datos:', err);
  } else {
    console.log('Conectado a la base de datos SQLite.');
    initDatabase();
  }
});

// Inicializar tablas
function initDatabase() {
  // Tabla de clientes
  db.run(`CREATE TABLE IF NOT EXISTS clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    contact TEXT,
    phone TEXT,
    email TEXT,
    address TEXT,
    discount REAL DEFAULT 0,
    payment_terms TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
  
  // Tabla de baños
  db.run(`CREATE TABLE IF NOT EXISTS bathrooms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nfc_code TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'available',
    client_id INTEGER,
    rental_start DATETIME,
    rental_end DATETIME,
    maintenance_frequency TEXT NOT NULL DEFAULT 'none',
    last_maintenance DATETIME,
    next_maintenance DATETIME,
    location TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients (id)
  )`);
  
  // Tabla de mantenciones
  db.run(`CREATE TABLE IF NOT EXISTS maintenances (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    bathroom_id INTEGER NOT NULL,
    technician_id INTEGER,
    scheduled_date DATETIME NOT NULL,
    completed_date DATETIME,
    status TEXT NOT NULL DEFAULT 'pending',
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bathroom_id) REFERENCES bathrooms (id)
  )`);
  
  // Tabla de facturas
  db.run(`CREATE TABLE IF NOT EXISTS invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    issue_date DATE NOT NULL,
    due_date DATE NOT NULL,
    amount REAL NOT NULL,
    discount REAL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'pending',
    payment_method TEXT,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients (id)
  )`);
  
  // Insertar datos de ejemplo
  db.get("SELECT COUNT(*) as count FROM clients", (err, row) => {
    if (row.count === 0) {
      // Insertar clientes de ejemplo
      db.run(`INSERT INTO clients (name, contact, phone, email, address, discount, payment_terms) 
              VALUES ('Constructora Norte S.A.', 'Juan Pérez', '+56912345678', 'juan@constructoranorte.cl', 'Av. Principal 1234', 5, '30')`);
      
      // Insertar baños de ejemplo
      db.run(`INSERT INTO bathrooms (nfc_code, status, client_id, maintenance_frequency, location) 
              VALUES ('NFC-00125', 'rented', 1, 'weekly2', 'Obra Norte')`);
    }
  });
}

module.exports = db;
            