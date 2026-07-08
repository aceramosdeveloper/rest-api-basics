const express = require("express");

const router = express.Router();
const customerRoutes = require('./modules/customers/customer.routes');

router.use('/customers', customerRoutes);

module.exports = router;
