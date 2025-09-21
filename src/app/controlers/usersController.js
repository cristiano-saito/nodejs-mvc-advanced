import usersService from '../services/usersService.js';

class UsersController {
  constructor() {
    this.users = [];
  }

  //listar todos os usuários
  async list(req, res) {
    try {
      const users = await usersService.getAllUsers();

      res.json({
        message: 'Usuários encontrados',
        data: users,
        count: users.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar usuários',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  //listar um usuário
  async show(req, res) {
    try {
      const { id } = req.params;
      const user = await usersService.getUserById(id);

      if (!user) {
        return res.status(404).json({
          error: 'Usuário não encontrado',
          userId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Usuário encontrado',
        data: user,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar usuário',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  //criar um usuário
  async create(req, res) {
    try {
      const { name, email, password } = req.body;

      const newUser = await usersService.createUser({
        name,
        email,
        password
      });

      const responseData = {
        id:newUser.id,
        name:newUser.name,
        email:newUser.email,
        createdAt:newUser.createdAt
      };

      res.status(201).json({
        message: 'Usuário criado com sucesso',
        data: responseData,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao criar usuário',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Atualizar um usuário
  async update(req, res) {
    try {
      const { id } = req.params;
      const user = await usersService.updateUser(id, req.body);

      if (!user) {
        return res.status(404).json({
          error: 'Usuário não encontrado',
          userId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Usuário atualizado com sucesso',
        data: user,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(400).json({
        error: 'Erro ao atualizar usuário',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  // Deletar um usuário
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await usersService.deleteUser(id);

      if (!deleted) {
        return res.status(404).json({
          error: 'Usuário não encontrado',
          userId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Usuário deletado com sucesso',
        userId: id,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao deletar usuário',
        message: error.message,
        status: 'ERROR'
      });
    }
  }
}
export default new UsersController();
