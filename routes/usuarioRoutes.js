import express from "express";

import{
    adicionar
} from'../controllers/usuarioController.js';


const rotas = express.Router();

rotas.post('/Usuarios', adicionar);

export default rotas;