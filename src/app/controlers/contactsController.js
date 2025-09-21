import contactService from '../services/contactService.js';

class ContactsController {
  constructor() {
    this.contacts = [];
  }

  // Listar todos os contatos
  async list(req, res) {
    try {
      const contacts = await contactService.getAllContacts();
      res.json({
        message: 'Contatos encontrados',
        data: contacts,
        count: contacts.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar contatos',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Listar um contato por ID
  async show(req, res) {
    try {
      const { id } = req.params;
      const contact = await contactService.getContactById(id);

      if (!contact) {
        return res.status(404).json({
          error: 'Contato não encontrado',
          contactId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Contato encontrado',
        data: contact,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar contato',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Criar um contato
  async create(req, res) {
    try {
      const contact = await contactService.createContact(req.body);

      res.status(201).json({
        message: 'Contato criado com sucesso',
        data: contact,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(400).json({
        error: 'Erro ao criar contato',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Atualizar um contato
  async update(req, res) {
    try {
      const { id } = req.params;
      const contact = await contactService.updateContact(id, req.body);

      if (!contact) {
        return res.status(404).json({
          error: 'Contato não encontrado',
          contactId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Contato atualizado com sucesso',
        data: contact,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(400).json({
        error: 'Erro ao atualizar contato',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Deletar um contato
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await contactService.deleteContact(id);

      if (!deleted) {
        return res.status(404).json({
          error: 'Contato não encontrado',
          contactId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Contato deletado com sucesso',
        contactId: id,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao deletar contato',
        message: error.message,
        status: 'ERROR'
      });
    }
  }
}

export default new ContactsController();
