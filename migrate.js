require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/Users');
const Chantiers = require('./models/Materiels');

async function migrateData() {
  try {
    await connectDB();

    const firstAdmin = await User.findOne({ role: 'admin' });
    if (!firstAdmin) {
      console.log("❌ Aucun admin trouvé.");
      process.exit(1);
    }

    const result = await Chantiers.updateMany(
      { user_id: { $exists: false } }, // condition
      { $set: { user_id: firstAdmin._id } } // mise à jour
    );

    console.log(`✅ Migration terminée : ${result.modifiedCount} Materiels mis à jour`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur migration:', error.message);
    process.exit(1);
  }
}

migrateData();
