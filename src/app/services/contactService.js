import db from '../models/index.js';
const { Contact } = db;

class ContactService {
  constructor() {
    this.customers = [];
  }

  async getAllContacts() {
    try {
      return await Contact.findAll();
    } catch (error) {
      console.error('Erro ao buscar contacts:', error);
      throw error;
    }
  }

  async getContactById(id) {
    try {
      return await Contact.findByPk(id);
    } catch (error) {
      console.error('Erro ao buscar contact por ID:', error);
      throw error;
    }
  }

  async createContact(contacData) {
    try {
      // Validação básica
      if (!contacData.name || !contacData.email) {
        throw new Error('Nome e email são obrigatórios');
      }

      return await Contact.create(contacData);
    } catch (error) {
      console.error('Erro ao criar contact:', error);
      throw error;
    }
  }

  async updateContact(id, contactData) {
    try {
      return await Contact.update(contactData, { where: { id } });
    } catch (error) {
      console.error('Erro ao atualizar contact:', error);
      throw error;
    }
  }

  async deleteContact(id) {
    try {
      return await Contact.destroy({ where: { id } });
    } catch (error) {
      console.error('Erro ao deletar contact:', error);
      throw error;
    }
  }
}

export default new ContactService();
