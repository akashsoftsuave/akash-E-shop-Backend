const { DataTypes } = require('sequelize');
const { sequelize } = require('../index');

const Users = sequelize.define('Users', {
    userid:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name:{
        type : DataTypes.STRING,
        allowNull:false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role:{
        type: DataTypes.STRING,
        allowNull:false
    },
    created_at:{
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    tableName : 'users',
    timestamps : false
});

module.exports = Users;