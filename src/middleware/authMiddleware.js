const jwt = require('jsonwebtoken');
const User = require('../models/users.js');

function authMiddleware(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token) {
        return res.status(401).json({ error: "Acesso negado. Token não fornecido!"});
    }

    jwt.verify(token, process.env.JWT_SIGNATURE, async (err, user) => {
        if(err) {
            return res.status(403).json({ error: "Token inválido!"});
        }

        const userModel = await User.findById(user.id);

        req.user = userModel;
        next();
    });
}

module.exports = authMiddleware;