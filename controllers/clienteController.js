import Cliente from "../models/Cliente.js";


export const adicionar = async (req, res) => {
    try{
        const {nome,email,telefone,cpf} = req.body;
        const cliente = await Cliente.create({
            nome,
            email,
            telefone,
            cpf
        });

        res.status(201).json(cliente);

    }catch(erro){
        res.status(500).json({
            message: "Erro ao criar cliente",
            error: erro.message
        });
    }
};


export const listar = async (req, res) => {
    try{
        const clientes = await Cliente.findAll();

        res.status(200).json(clientes);

    }catch(erro){
        res.status(500).json({
            message: "Erro ao listar clientes",
            error: erro.message
        });
    }
};


export const buscarPorId = async (req, res) => {
    try{
        const {id} = req.params;
        const cliente = await Cliente.findByPk(id);

        res.status(200).json(cliente);

    }catch(erro){
        res.status(500).json({
            message: "Erro ao buscar cliente",
            error: erro.message
        });
    }
};


export const atualizar = async (req, res) => {
    try{
        const {id} = req.params;
        const {nome,email,telefone,cpf} = req.body;
        await Cliente.update({
            nome,
            email,
            telefone,
            cpf
        }, {
            where: {id}
        });

        res.status(200).json({message: "Cliente atualizado"});

    }catch(erro){
        res.status(500).json({
            message: "Erro ao atualizar cliente",
            error: erro.message
        });
    }
};


export const excluir = async (req, res) => {
    try{
        const {id} = req.params;
        await Cliente.destroy({
            where: {id}
        });

        res.status(200).json({message: "Cliente excluído"});

    }catch(erro){
        res.status(500).json({
            message: "Erro ao excluir cliente",
            error: erro.message
        });
    }
};