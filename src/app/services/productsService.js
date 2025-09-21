import db from '../models/index.js';
const { Product, Customer } = db;

class ProductsService {
  constructor() {
    this.products = [];
  }

  async getAllProducts() {
    try {
      return await Product.findAll({
        include: [
          {
            model: Customer,
            as: 'customer'
          }
        ]
      });
    } catch (error) {
      console.error('Erro ao buscar produtos:', error);
      throw error;
    }
  }

  async getProductById(id) {
    try {
      return await Product.findByPk(id, {
        include: [
          {
            model: Customer,
            as: 'customer'
          }
        ]
      });
    } catch (error) {
      console.error('Erro ao buscar produto por ID:', error);
      throw error;
    }
  }

  async createProduct(productData) {
    console.log(productData);

    try {
      // Validação básica
      if (!productData.name) {
        throw new Error('Nome é obrigatório');
      }

      return await Product.create(productData);
    } catch (error) {
      console.error('Erro ao criar produto:', error);
      throw error;
    }
  }

  async updateProduct(id, productData) {
    try {
      return await Product.update(productData, { where: { id } });
    } catch (error) {
      console.error('Erro ao atualizar produto:', error);
      throw error;
    }
  }

  async deleteProduct(id) {
    try {
      return await Product.destroy({ where: { id } });
    } catch (error) {
      console.error('Erro ao deletar produto:', error);
      throw error;
    }
  }
}

export default new ProductsService();
