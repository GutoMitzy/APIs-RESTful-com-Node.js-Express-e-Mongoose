const password = (value, helpers) => {
    if(value.length < 8) {
        return helpers.message("A senha deve ter no mínimo 8 caracteres!");
    }

    if(!value.match(/\d/) || !value.match(/[a-zA-Z]/)) {
        return helpers.message("A senha deve conter pelo menos uma letra e um número!");
    }

    return value;
}

module.exports = { password };