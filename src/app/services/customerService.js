import db from '../models/index.js';
import { Op } from 'sequelize';

const { Customer, Contact, Product } = db;

class CustomerService {
  constructor() {
    this.customers = [];
  }

  async getAllCustomers(filter = {}) {
    let where = {};

    // Aplicar filtros apenas se existirem e não forem vazios
    if (filter.name && filter.name.trim() !== '') {
      where = {
        ...where,
        name: {
          [Op.iLike]: `%${filter.name}%`
        }
      };
    }
    if (filter.status && filter.status.trim() !== '') {
      where = {
        ...where,
        status: {
          [Op.in]: `${filter.status}`.split(',').map(status => status.trim().toLowerCase())
        }
      };
    }
    if (filter.email && filter.email.trim() !== '') {
      where = {
        ...where,
        email: {
          [Op.iLike]: `%${filter.email}%`
        }
      };
    }
    if (filter.updatedAfter && filter.updatedAfter.trim() !== '') {
      where = {
        ...where,
        updatedAt: {
          [Op.gte]: new Date(filter.updatedAfter)
        }
      };
    }
    if (filter.updatedBefore && filter.updatedBefore.trim() !== '') {
      where = {
        ...where,
        updatedAt: {
          [Op.lte]: new Date(filter.updatedBefore)
        }
      };
    }
    if (filter.createdAfter && filter.createdAfter.trim() !== '') {
      where = {
        ...where,
        createdAt: {
          [Op.gte]: new Date(filter.createdAfter)
        }
      };
    }
    if (filter.createdBefore && filter.createdBefore.trim() !== '') {
      where = {
        ...where,
        createdAt: {
          [Op.lte]: new Date(filter.createdBefore)
        }
      };
    }

    // Configurar paginação e ordenação com valores padrão
    const page = filter.page || 1;
    const limit = filter.limit || 10;
    const sort = filter.sort || 'id';
    const order = filter.order || 'ASC';
    const offset = (page - 1) * limit;

    try {
      return await Customer.findAll({
        where,
        include: [
          {
            model: Contact,
            as: 'contacts',
            attributes: ['id', 'name', 'email','status']
          },
          {
            model: Product,
            as: 'products',
            attributes: ['id', 'name', 'description', 'price']
          }
        ],
        order: [[sort, order]],
        offset,
        limit
      });
    } catch (error) {
      console.error('Erro ao buscar customers:', error);
      throw error;
    }
  }

  async getCustomerById(id) {
    try {
      return await Customer.findByPk(id);
    } catch (error) {
      console.error('Erro ao buscar customer por ID:', error);
      throw error;
    }
  }

  async createCustomer(customerData) {
    try {
      // Validação básica
      if (!customerData.name || !customerData.email) {
        throw new Error('Nome e email são obrigatórios');
      }

      return await Customer.create(customerData);
    } catch (error) {
      console.error('Erro ao criar customer:', error);
      throw error;
    }
  }

  async updateCustomer(id, customerData) {
    try {
      return await Customer.update(customerData, { where: { id } });
    } catch (error) {
      console.error('Erro ao atualizar customer:', error);
      throw error;
    }
  }

  async deleteCustomer(id) {
    try {
      return await Customer.destroy({ where: { id } });
    } catch (error) {
      console.error('Erro ao deletar customer:', error);
      throw error;
    }
  }
}

export default new CustomerService();
