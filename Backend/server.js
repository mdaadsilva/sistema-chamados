const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importa a instância do sequelize e os modelos
const db = require('./models');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// --- NOVA SEÇÃO: Conexão e Sincronização com o Postgres ---
async function startServer() {
  try {
    await db.sequelize.authenticate();
    console.log('✅ Conexão com o PostgreSQL estabelecida com sucesso.');

    // Sincroniza os modelos com o banco de dados.
    // { force: true } apaga e recria as tabelas (bom para desenvolvimento)
    // Em produção, você usaria migrações.
    await db.sequelize.sync({ force: true });
    console.log('🔄 Tabelas sincronizadas com o banco de dados.');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor backend rodando na porta ${PORT}`);
    });

  } catch (error) {
    console.error('❌ Não foi possível conectar ao banco de dados:', error);
  }
}

// Rota de teste
app.get('/api', (req, res) => {
  res.json({ message: "Olá! A API (agora com Postgres) está funcionando! 🎉" });
});

app.use('/api/auth', require('./routes/auth'));

startServer();