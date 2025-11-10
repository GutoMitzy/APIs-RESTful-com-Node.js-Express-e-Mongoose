const {Strategy: JWTStrategy, ExtractJwt} = require('passport-jwt');
const config = require('./config');
const { token } = require('morgan');
const {tokenTypes} = require('../config/tokens').tokenTypes;
const {User} = require('../models');

const jwtOptions = {
    secretOrKey: config.jwt.secret,
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
}

const jwtVerify = async(payload, done) => {
    try {
        if(payload.type != tokenTypes.ACCESS) {
            throw new Error('Tipo de Token Inválido.');
        }

        const user = await User.findById(payload.sub); // VERIFICAR COMO SALVAMOS AO GERAR TOKEN
        if(!user) {
            return done(null, false);
        }

        done(null, user);

    } catch(err) {
        done(err, false);
    }
}

const jwtStrategy = new JWTStrategy(jwtOptions, jwtVerify);

module.exports = {
    jwtStrategy,
};