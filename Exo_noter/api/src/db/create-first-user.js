const bcrypt = require('bcrypt');
const User = require('../models/user-model');

const createFirstUser = async () => {
  try {
    const existing = await User.findOne({ username: 'admin' });
    if (existing) {
      console.log("Utilisateur admin déjà existant, skip.");
      return;
    }

    const hash = await bcrypt.hash('admin', 10);
    const user = await User.create({ username: 'admin', password: hash });
    console.log(`✅ Premier utilisateur créé : ${user.username}`);
  } catch (error) {
    console.log(`❌ Erreur création utilisateur : ${error}`);
  }
};

module.exports = { createFirstUser };