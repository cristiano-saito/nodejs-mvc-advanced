import productsService from '../services/productsService.js';
class ProductsController {
  constructor() {
    this.products = [];
  }

  //listar todos os produtos
  async list(req, res) {
    try {
      const products = await productsService.getAllProducts();
      res.json({
        message: 'Produtos encontrados',
        data: products,
        count: products.length,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar produtos',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  //listar um produto
  async show(req, res) {
    try {
      const { id } = req.params;
      const product = await productsService.getProductById(id);

      if (!product) {
        return res.status(404).json({
          error: 'Produto não encontrado',
          productId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Produto encontrado',
        data: product,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao buscar produto',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  //criar um produto
  async create(req, res) {
    try {
      const { name, description, value, customerId } = req.body;

      if (!name) {
        return res.status(400).json({
          error: 'Nome é obrigatório',
          status: 'ERROR'
        });
      }

      const newProduct = await productsService.createProduct({ name, description, value, customerId });

      res.status(201).json({
        message: 'Produto criado com sucesso',
        data: newProduct,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao criar produto',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  //atualizar um produto
  async update(req, res) {
    try {
      const { id } = req.params;
      const product = await productsService.updateProduct(id, req.body);

      if (!product) {
        return res.status(404).json({
          error: 'Produto não encontrado',
          productId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Produto atualizado com sucesso',
        data: product,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(400).json({
        error: 'Erro ao atualizar produto',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

  //deletar um produto
  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await productsService.deleteProduct(id);

      if (!deleted) {
        return res.status(404).json({
          error: 'Produto não encontrado',
          productId: id,
          status: 'NOT_FOUND'
        });
      }

      res.json({
        message: 'Produto deletado com sucesso',
        productId: id,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      res.status(500).json({
        error: 'Erro ao deletar produto',
        message: error.message,
        status: 'ERROR'
      });
    }
  }

}

export default new ProductsController();
