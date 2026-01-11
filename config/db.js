const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose
    .connect("mongodb+srv://fatoumatatouppebarry708_db_user:LOoH01t98c7DrWNo@cluster1.ktcijmb.mongodb.net/Decowises")
    .then(() => console.log("✅ Connexion MongoDB réussie"))
    .catch((err) => console.log("❌ Erreur de connexion :", err))
};

module.exports = connectDB;