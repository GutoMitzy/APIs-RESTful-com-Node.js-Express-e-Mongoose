const express = require('express');
const mongoose = require('mongoose');
const logger = require('./src/config/logger.js');
const morgan = require('./src/config/morgan.js');
const {errorHandler} = require('./src/middleware/error.js');

const { userRoute, accountRoute, authRoute } = require("./src/routes");

const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(morgan.successHandler);
app.use(morgan.errorHandler);

app.use(express.json());
app.use("/users", userRoute);
app.use("/accounts", accountRoute);
app.use("/auth", authRoute);

app.use(errorHandler);

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        logger.info("Conectado ao MongoDB");
        app.listen(process.env.PORT, () => {
        logger.info(`Servidor rodando na porta ${process.env.PORT}!`)
        });
    })
    .catch((err) => {
        logger.error("Erro ao conectar ao MongoDB. ");
    })
