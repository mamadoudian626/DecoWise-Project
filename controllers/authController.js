const User = require('../models/Users');
const jwt = require('jsonwebtoken')


// ✅ REGISTER - Créer un utilisateur
exports.createUser = async (req, res) => {
  try {
    console.log('📝 Tentative d\'inscription:', req.body.email);
    
    // Vérifier si l'utilisateur existe
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'Cet email est déjà utilisé' 
      });
    }

    // Créer l'utilisateur
    const user = new User(req.body);
    await user.save();
    
    // Créer le token JWT
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    console.log('✅ Utilisateur créé:', user.email);
    
    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      user: {
        id: user._id,
        nom_prenom: user.nom_prenom,
        email: user.email,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('❌ Erreur register:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur',
      error: error.message 
    });
  }
};

// ✅ LOGIN - Connexion
exports.login= async (req, res) => {
  try {
    console.log('🔐 Tentative de connexion:', req.body.email);
    
    const { email, password } = req.body;
    
    // Trouver l'utilisateur avec le password
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Email ou mot de passe incorrect' 
      });
    }
    
    // Vérifier le password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Email ou mot de passe incorrect' 
      });
    }
    
    // Créer le token
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    console.log('✅ Connexion réussie:', user.email);
    
    res.json({
      success: true,
      message: 'Connexion réussie',
      user: {
        id: user._id,
        nom_prenom: user.nom_prenom,
        email: user.email,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('❌ Erreur login:', error.message);
    res.status(500).json({ 
      success: false, 
      message: 'Erreur serveur',
      error: error.message 
    });
  }
}
