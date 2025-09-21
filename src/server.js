import app from './app.js';
import db from './app/models/index.js';
import dotenv from 'dotenv';

dotenv.config({ path: './config.env' });

const PORT = process.env.PORT || 3000;

app.listen(PORT, async() => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📱 Acesse: http://localhost:${PORT}`);

  try {
    // Testar conexão com o banco de dados PostgreSQL
    await db.sequelize.authenticate();
    console.log('✅ Conexão com PostgreSQL estabelecida!');

    // Sincronizar modelos (opcional - apenas para desenvolvimento)
    if (process.env.NODE_ENV === 'development') {
      await db.sequelize.sync({ alter: true });
      console.log('🔄 Modelos sincronizados com o banco de dados');
    }

    console.log('\n🗄️  Banco de dados PostgreSQL disponível em: localhost:5432');
    console.log('🌐 pgAdmin disponível em: http://localhost:8080');
  } catch (error) {
    console.error('❌ Erro ao conectar com o banco de dados:', error.message);
  }
});
