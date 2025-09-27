const express = require('express');
const mongoose = require('mongoose');
const usersroute = require('./src/routes/usersroute.js');
const accountroute = require('./src/routes/accountroute.js');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());
app.use("/users", usersroute);
app.use("/accounts", accountroute);

mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("Conectado ao MongoDB");
        app.listen(process.env.PORT, () => {
        console.log(`Servidor rodando na porta ${process.env.PORT}!`)
        });
    })
    .catch((err) => {
        console.log("Erro ao conectar ao MongoDB. ");
    })
