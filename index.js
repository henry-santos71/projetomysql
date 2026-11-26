import express from "express";

import conexao from "./config/database.js";
import clienteRotas from "./routes/clienteRoutes.js";

const app = express();

app.use(express.json());
app.use('/clientes', clienteRotas);

app.get('/', (req, res) => {
    res.send('API funcionando corretamente');
});

const iniciar = async () => {
    
    try {   
        await conexao.authenticate();
        console.log("Conexão Funcionando");

        await conexao.sync();

        console.log("Tabelas sincronizadas");

        app.listen(3000, () => {
            console.log("Servidor rodando na porta 3000");
        });
    }catch (erro) {
        console.log("Erro ao conectar ao banco de dados:", erro);
    }    

};

iniciar();