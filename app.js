const express = require('express');
const v1Routes = require("./api/v1/routes");
const v2Routes = require("./api/v2/routes");


// Initialize express
const app = express();

// Parse JSON request sa body
app.use(express.json());

// Api Routes
app.use('/api/v1', v1Routes);
app.use('/api/v2', v2Routes);

// Root Route
app.get("/", (request, response) => {
    response.json({
        message: "API Tutorial!!",
    })
})

module.exports = app;


