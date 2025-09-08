const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const log = require("../Logging-Middleware/index.js");


const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes
const shortenerRoutes = require("./routes/shortener");
app.use('/', shortenerRouter);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
    log("backend", "info", "service", `Backend started on port ${PORT}`);
});
