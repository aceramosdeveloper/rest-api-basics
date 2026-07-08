const express = require("express");

const router = express.Router();
const bookRoutes = require('./modules/books/book.routes');

router.use('/books',bookRoutes);

module.exports = router;
