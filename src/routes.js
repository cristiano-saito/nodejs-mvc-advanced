import { Router } from 'express';
import customers from './app/controlers/customersController.js';
import users from './app/controlers/usersController.js';
import products from './app/controlers/productsController.js';
import contacts from './app/controlers/contactsController.js';
import { validate, schemas } from './app/middleware/validation.js';

const routes = Router();

routes.get('/customers', customers.list);
routes.get('/customers/:id', customers.show);
routes.post('/customers', validate(schemas.createCustomer), customers.create);
routes.put('/customers/:id', validate(schemas.updateCustomer), customers.update);
routes.delete('/customers/:id', customers.delete);

routes.get('/users', users.list);
routes.get('/users/:id', users.show);
routes.post('/users', validate(schemas.createUser), users.create);
routes.put('/users/:id', validate(schemas.updateUser), users.update);
routes.delete('/users/:id', users.delete);

routes.get('/products', products.list);
routes.get('/products/:id', products.show);
routes.post('/products', validate(schemas.createProduct), products.create);
routes.put('/products/:id', validate(schemas.updateProduct), products.update);
routes.delete('/products/:id', products.delete);

routes.get('/contacts', contacts.list);
routes.get('/contacts/:id', contacts.show);
routes.post('/contacts', validate(schemas.createContact), contacts.create);
routes.put('/contacts/:id', validate(schemas.updateContact), contacts.update);
routes.delete('/contacts/:id', contacts.delete);

// Rota básica
routes.get('/', (req, res) => {
  res.json({
    message: 'Bem-vindo ao servidor Express!',
    timestamp: new Date().toISOString(),
    status: 'OK'
  });
});

export default routes;
