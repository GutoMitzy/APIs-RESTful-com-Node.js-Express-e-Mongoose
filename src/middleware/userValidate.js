function userValidate(req, res, next) {
    const {name, email} = req.body;

    if(!name || !email) {
        return res.status(400).json({message: "Nome e email são obrigatórios!"});
    }
    
    console.log("Validação ok");
    next();
}

module.exports = userValidate;