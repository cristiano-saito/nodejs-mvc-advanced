import Sequelize from 'sequelize';
import config from '../../config/database.js';
import customer from '../models/customerModel.js';
import product from '../models/productModel.js';
import user from '../models/userModel.js';
import contact from '../models/contactModel.js';

const models = [customer, product, user, contact];

class Database {
  constructor() {
    this.connection = new Sequelize(config.development);
    this.associate();
  }

  async init() {
    models.forEach(model => model.init(this.connection));
  }

  associate() {
    models.forEach(model => {
      if (model.associate) {
        model.associate(this.connection.models);
      }
    });
  }

}

export default new Database();
