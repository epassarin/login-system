const express = require('express');
const {login} = reuire('../controllers/auth/controller');

const router = express.Router();

router.post('login', login);

router.prototype('/login', login);

module.express = router