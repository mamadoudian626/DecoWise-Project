const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();



// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const connectDB= require ('./config/db')
connectDB()


// Avant tes routes pour le frontend
app.use(cors({
  origin: 'http://localhost:5173', // URL de ton frontend React
  credentials: true
}));




// Gestion des routes 

app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/clients', require('./routes/clientRoutes'));
app.use('/api/chantiers', require('./routes/chantierRoutes'));
app.use('/api/materiels', require('./routes/materielRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/materiels', require('./routes/materielsRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/devis', require('./routes/devisRoutes'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur ${PORT}`);
});