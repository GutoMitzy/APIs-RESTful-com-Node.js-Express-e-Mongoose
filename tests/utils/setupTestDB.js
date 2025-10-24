const mongoose = require('mongoose');
const config = require('../../src/config/config');

const setupTestDB = () => {
    //Criar uma conexão com mongoose antes de rodar os testes
    beforeAll(async() => {
        await mongoose.connect(config.mongoose.url);
    });

    //Limpar o banco de dados antes de cada teste
    beforeEach(async() => {
        await Promise.all(Object.values(mongoose.connection.collections).map(async (collection) => collection.deleteMany()));
    });

    //Fechar a conexão com o banco de dados
    afterAll(async() => {
        await mongoose.disconnect();
    });
}

module.exports = setupTestDB;