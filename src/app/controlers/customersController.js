import customersService from '../services/customerService.js';
import { object, string } from 'yup';

class CustomersController {
  constructor() {
    this.customers = [];
  }

  // Listar todos os clientes
  async list(req, res) {
    try {
      const filter = {
        status: req.query.status || 'active',
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sort: req.query.sort || 'created_at',
        order: req.query.order || 'desc',
        name: req.query.name || '',
        email: req.query.email || '',
        updatedAfter: req.query.updatedAfter || '',
        updatedBefore: req.query.updatedBefore || '',
        createdAfter: req.query.createdAfter || '',
        createdBefore: req.query.createdBefore || ''
      };
      const customers = await customersService.getAllCustomers(filter);
      res.json({
        message: 'Customers encontrados',
        data: customers,
        count: customers.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar customers',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Listar um cliente por ID
  async show(req, res) {
    try {
      const { id } = req.params;
      const customer = await customersService.getCustomerById(id);

      if (!customer) {
        return res.status(404).json({
          error: 'Customer não encontrado',
          customerId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Customer encontrado',
        data: customer,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar customer',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Criar um cliente
  async create(req, res) {
    const customerSchema = object().shape(
      {
        name: string().required(),
        email: string().email().required(),
        status: string().uppercase()
      }
    );

    const { error } = await customerSchema.validate(req.body);

    if (error) {
      return res.status(400).json({ error: error.errors });
    }

    try {
      const customer = await customersService.createCustomer(req.body);

      res.status(201).json({
        message: 'Customer criado com sucesso',
        data: customer,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(400).json({
        error: 'Erro ao criar customer',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Atualizar um cliente
  async update(req, res) {
    try {
      const { id } = req.params;
      const customer = await customersService.updateCustomer(id, req.body);

      if (!customer) {
        return res.status(404).json({
          error: 'Customer não encontrado',
          customerId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Customer atualizado com sucesso',
        data: customer,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(400).json({
        error: 'Erro ao atualizar customer',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Deletar um cliente
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await customersService.deleteCustomer(id);

      if (!deleted) {
        return res.status(404).json({
          error: 'Customer não encontrado',
          customerId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Customer deletado com sucesso',
        customerId: id,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao deletar customer',
        message: error.message,
        status: 'ERROR'
      });
    }
  }
}

export default new CustomersController();
