const { DataTypes } = require('sequelize');
const { sequelize } = require('../index');

const Token = sequelize.define('TOken', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    token:{
        type: DataTypes.STRING,
        allowNull: false
    },
    created_at: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    tableName: 'user_tokens',
    timestamps: false,      
})

module.exports = Token;