const sequelize = require('../config/database');
const User = require('./User');
const Ticket = require('./Ticket');

// Definindo as associações
// Um usuário (User) pode ter vários chamados (Ticket)
User.hasMany(Ticket, {
  foreignKey: {
    name: 'userId', // Nome da coluna na tabela de Tickets
    allowNull: false
  },
  onDelete: 'CASCADE', // Se um usuário for deletado, seus tickets também serão
});

// Um chamado (Ticket) pertence a um usuário (User)
Ticket.belongsTo(User, {
  foreignKey: {
    name: 'userId',
    allowNull: false
  }
});

const db = {
  sequelize,
  User,
  Ticket,
};

module.exports = db;