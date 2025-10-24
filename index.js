const config = require('./src/config/config.js');
const app = require('./server.js');
const mongoose = require('mongoose');
const logger = require('./src/config/logger.js');

mongoose.connect(config.mongoose.url)
    .then(() => {
        logger.info("Conectado ao MongoDB");
        app.listen(config.port, () => {
        logger.info(`Servidor rodando na porta ${config.port}!`)
        });
    })
    .catch((err) => {
        logger.error("Erro ao conectar ao MongoDB. ");
    })