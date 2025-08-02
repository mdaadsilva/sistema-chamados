const { User } = require('../models'); // Importa o modelo User do index.js da pasta models
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Função para Registrar um novo usuário
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Verifica se o email já está em uso
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Este email já está em uso.' });
    }

    // Criptografa a senha
    const hashedPassword = await bcrypt.hash(password, 12);

    // Cria o usuário no banco de dados
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: 'Usuário registrado com sucesso!', userId: user.id });

  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor ao tentar registrar.', error: error.message });
  }
};

// Função para Fazer Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Busca o usuário pelo email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    // Compara a senha enviada com a senha criptografada no banco
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: 'Senha incorreta.' });
    }

    // Gera o Token JWT
    // O token contém o ID do usuário e expira em 1 hora
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      'sua_chave_secreta_super_segura', // Troque por uma variável de ambiente!
      { expiresIn: '1h' }
    );

    res.status(200).json({ token, userId: user.id, message: 'Login realizado com sucesso!' });

  } catch (error) {
    res.status(500).json({ message: 'Erro no servidor ao tentar fazer login.', error: error.message });
  }
};