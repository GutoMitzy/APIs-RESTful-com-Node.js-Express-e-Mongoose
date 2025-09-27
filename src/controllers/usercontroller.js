const User = require('../models/users');

async function createUser(req, res) {
    const {name, email} = req.body;

    const user = new User({name, email});
    await user.save()
        .then(() => console.log('Usuário salvo com sucesso'))
        res.status(201).json(user);
}

async function allUsers(req, res) {
    const users = await User.find().populate('accounts');
    res.json(users);
}

async function getById(req, res) {
    try {
        const user = await User.findById(req.params.id).populate('accounts');
        if(!user) {
            return res.status(404).json({erro: "Usuário não encontrado!"});
        }
        res.json(user);
    } catch(err) {
        res.status(400).json({erro: "ID inválido!"});
    }
}

async function updateUser(req, res) {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body);
        const userUpdated = await User.findById(req.params.id);
        res.json(userUpdated);
    } catch(err) {
        res.status(400).json({erro: "ID inválido!"});
    }
}

async function deleteUser(req, res) {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(204).send();

    } catch(err) {
        res.status(400).json({erro: "ID inválido!"});
    }
}
module.exports = {createUser, allUsers, getById, updateUser, deleteUser,};