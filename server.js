const express = require('express');
const morgan = require('./src/config/morgan.js');
const {errorHandler, errorConverter} = require('./src/middleware/error.js');
const { userRoute, accountRoute, authRoute } = require("./src/routes");
const config = require('./src/config/config.js');

const app = express();

if(config.env !== "test") {
    app.use(morgan.successHandler);
    app.use(morgan.errorHandler);
}

app.use(express.json());

app.use("/users", userRoute);
app.use("/accounts", accountRoute);
app.use("/auth", authRoute);

app.use(errorConverter);
app.use(errorHandler);

module.exports = app;
