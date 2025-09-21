import express from 'express';
import routes from './routes.js';
import dotenv from 'dotenv';
import database from './app/database/index.js';

dotenv.config({ path: './config.env' });

class App {
  constructor() {
    this.server = express();
    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.server.use(express.json());
    this.server.use(express.urlencoded({ extended: true }));
  }

  routes() {
    this.server.use(routes);

    // Middleware para rotas não encontradas (deve vir depois das rotas)
    this.server.use('*', (req, res) => {
      res.status(404).json({
        error: 'Rota não encontrada',
        path: req.originalUrl,
        method: req.method,
        status: 'NOT_FOUND'
      });
    });

    // Middleware de tratamento de erros (deve vir por último)
    this.server.use((err, req, res) => {
      console.error(err.stack);
      res.status(500).json({
        error: 'Algo deu errado!',
        status: 'ERROR'
      });
    });
  }

}

export default new App().server;
