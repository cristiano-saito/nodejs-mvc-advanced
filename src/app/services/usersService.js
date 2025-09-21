import db from '../models/index.js';
import bcrypt from 'bcryptjs';
const { User } = db;

class UsersService {
  constructor() {
    this.users = [];
  }

  async getAllUsers() {
    return await User.findAll({
      attributes: ['id', 'name', 'email', 'createdAt','updatedAt']
    });
  }

  async getUserById(id) {
    const user = await User.findByPk(id);
    if (!user) {
      return null;
    }
    const objectUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
    return objectUser;
  }

  async createUser(userData) {
    try {
      // Validação básica
      if (!userData.name || !userData.email) {
        throw new Error('Nome e email são obrigatórios');
      }

      userData.password = await this.hashPassword(userData.password);

      return await User.create(userData);
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      throw error;
    }
  }

  async updateUser(id, userData) {
    try {
      const user = await User.findByPk(id);
      if (!user) {
        throw new Error('Usuário não encontrado');
      }
      if (userData.passwordNew) {
        userData.password = await this.hashPassword(userData.passwordNew);
      }
      if (userData.passwordCurrent) {
        const isPasswordValid = await this.comparePassword(userData.passwordCurrent, user.password);
        if (!isPasswordValid) {
          throw new Error('Senha atual incorreta');
        }
      }
      delete userData.passwordCurrent;
      delete userData.passwordNew;
      delete userData.passwordConfirmation;

      return await User.update({ ...userData, password: userData.password }, { where: { id } });
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      throw error;
    }
  }

  async deleteUser(id) {
    try {
      return await User.destroy({ where: { id } });
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      throw error;
    }
  }

  async hashPassword(password) {
    return await bcrypt.hash(password, 10);
  }
  async comparePassword(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }

}
export default new UsersService();
