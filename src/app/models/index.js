import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { Sequelize } from 'sequelize';
import config from '../../config/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const basename = path.basename(__filename);
const db = {};

let sequelize;
const dbConfig = config.development;
if (dbConfig.use_env_variable) {
  sequelize = new Sequelize(process.env[dbConfig.use_env_variable], dbConfig);
} else {
  sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, dbConfig);
}

// Importar modelos manualmente
import user from './userModel.js';
import product from './productModel.js';
import customer from './customerModel.js';
import contact from './contactModel.js';

// Inicializar modelos
const User = user(sequelize, Sequelize.DataTypes);
const Product = product(sequelize, Sequelize.DataTypes);
const Customer = customer(sequelize, Sequelize.DataTypes);
const Contact = contact(sequelize, Sequelize.DataTypes);

// Adicionar ao objeto db
db.User = User;
db.Product = Product;
db.Customer = Customer;
db.Contact = Contact;

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;
