import {DataTypes} from 'sequelize';
import conexao from '../config/database.js';

const Cliente = conexao.define('Cliente', {
    nome:{
        type: DataTypes.STRING,
        allowNull: false
    },

    email:{
        type: DataTypes.STRING,
        allowNull: false
    },

    telefone:{
        type: DataTypes.STRING
    },

    cpf:{
        type: DataTypes.STRING
    }

});

export default Cliente;