require('dotenv').config();

const app = require("./app");

app.listen(process.env.PORT, () => {
    console.log("Nag r-run na ung API sa port " + process.env.PORT);
})

