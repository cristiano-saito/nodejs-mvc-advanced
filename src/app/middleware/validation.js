import * as yup from 'yup';

// Middleware para validação com Yup
export const validate = (schema) => {
  return async(req, res, next) => {
    try {
      await schema.validate(req.body, { abortEarly: false });
      next();
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const errors = error.inner.map(err => ({
          field: err.path,
          message: err.message,
          value: err.value
        }));

        return res.status(400).json({
          error: 'Erro de validação',
          message: 'Dados inválidos fornecidos',
          details: errors,
          status: 'VALIDATION_ERROR'
        });
      }

      return res.status(500).json({
        error: 'Erro interno do servidor',
        message: 'Erro inesperado durante a validação',
        status: 'INTERNAL_ERROR'
      });
    }
  };
};

// Schemas de validação
export const schemas = {
  // Schema para criação de usuário
  createUser: yup.object().shape({
    name: yup.string()
      .required('Nome é obrigatório')
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    email: yup.string()
      .required('Email é obrigatório')
      .email('Email deve ter um formato válido')
      .max(255, 'Email deve ter no máximo 255 caracteres'),
    password: yup.string()
      .required('Senha é obrigatória')
      .min(6, 'Senha deve ter pelo menos 6 caracteres'),
    passwordConfirmation: yup.string()
      .min(6, 'Senha deve ter pelo menos 6 caracteres')
      .required('Senha é obrigatória')
      .oneOf([yup.ref('password'), null], 'As senhas não correspondem')
      .required('Confirmação de senha é obrigatória')
  }),

  // Schema para criação de produto
  createProduct: yup.object().shape({
    name: yup.string()
      .required('Nome é obrigatório')
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    description: yup.string()
      .max(500, 'Descrição deve ter no máximo 500 caracteres'),
    value: yup.number()
      .positive('Valor deve ser positivo')
      .typeError('Valor deve ser um número válido'),
    customerId: yup.number()
      .integer('Customer ID deve ser um número inteiro')
      .positive('Customer ID deve ser positivo')
      .typeError('Customer ID deve ser um número válido')
  }),

  // Schema para criação de customer
  createCustomer: yup.object().shape({
    name: yup.string()
      .required('Nome é obrigatório')
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    email: yup.string()
      .required('Email é obrigatório')
      .email('Email deve ter um formato válido')
      .max(255, 'Email deve ter no máximo 255 caracteres'),
    status: yup.string()
      .oneOf(['active', 'inactive'], 'Status deve ser "active" ou "inactive"')
      .default('active')
  }),

  // Schema para criação de contato
  createContact: yup.object().shape({
    name: yup.string()
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    email: yup.string()
      .email('Email deve ter um formato válido')
      .max(255, 'Email deve ter no máximo 255 caracteres'),
    status: yup.string()
      .oneOf(['active', 'inactive'], 'Status deve ser "active" ou "inactive"')
      .default('active'),
    customerId: yup.number()
      .required('Customer ID é obrigatório')
      .integer('Customer ID deve ser um número inteiro')
      .positive('Customer ID deve ser positivo')
      .typeError('Customer ID deve ser um número válido')
  }),

  // Schema para atualização de usuário
  updateUser: yup.object().shape({
    name: yup.string()
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres')
      .required('Nome é obrigatório'),
    email: yup.string()
      .email('Email deve ter um formato válido')
      .max(255, 'Email deve ter no máximo 255 caracteres')
      .required('Email é obrigatório'),
    passwordCurrent: yup.string()
      .min(6, 'Senha deve ter pelo menos 6 caracteres')
      .required('Senha é obrigatória'),
    passwordNew: yup.string()
      .min(6, 'Senha deve ter pelo menos 6 caracteres')
      .when('passwordCurrent', {
        is: (passwordCurrent) => passwordCurrent !== '',
        then: (schema) => schema.required('Senha é obrigatória'),
        otherwise: (schema) => schema.notRequired()
      }),
    passwordConfirmation: yup.string()
      .min(6, 'Senha deve ter pelo menos 6 caracteres')
      .required('Senha é obrigatória')
      .oneOf([yup.ref('passwordCurrent'), null], 'As senhas não correspondem')
      .required('Confirmação de senha é obrigatória')
  }),

  // Schema para atualização de produto
  updateProduct: yup.object().shape({
    name: yup.string()
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    description: yup.string()
      .max(500, 'Descrição deve ter no máximo 500 caracteres'),
    value: yup.number()
      .positive('Valor deve ser positivo')
      .typeError('Valor deve ser um número válido'),
    customerId: yup.number()
      .integer('Customer ID deve ser um número inteiro')
      .positive('Customer ID deve ser positivo')
      .typeError('Customer ID deve ser um número válido')
  }),

  // Schema para atualização de customer
  updateCustomer: yup.object().shape({
    name: yup.string()
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    email: yup.string()
      .email('Email deve ter um formato válido')
      .max(255, 'Email deve ter no máximo 255 caracteres'),
    status: yup.string()
      .oneOf(['active', 'inactive'], 'Status deve ser "active" ou "inactive"')
  }),

  // Schema para atualização de contato
  updateContact: yup.object().shape({
    name: yup.string()
      .min(2, 'Nome deve ter pelo menos 2 caracteres')
      .max(100, 'Nome deve ter no máximo 100 caracteres'),
    email: yup.string()
      .email('Email deve ter um formato válido')
      .max(255, 'Email deve ter no máximo 255 caracteres'),
    status: yup.string()
      .oneOf(['active', 'inactive'], 'Status deve ser "active" ou "inactive"'),
    customerId: yup.number()
      .integer('Customer ID deve ser um número inteiro')
      .positive('Customer ID deve ser positivo')
      .typeError('Customer ID deve ser um número válido')
  })
};
