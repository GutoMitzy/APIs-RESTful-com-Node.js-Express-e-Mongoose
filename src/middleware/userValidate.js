function userValidate(req, res, next) {
    const {name, email, password} = req.body;

    if(!name || !email || !password) {
        return res.status(400).json({message: "Nome e email são obrigatórios!"});
    }
    
    if(password.length < 8) {
        return res.status(400).json({message: "A senha deve ter no mínimo 8 caracteres!"});
    }

    next();
}

module.exports = userValidate;