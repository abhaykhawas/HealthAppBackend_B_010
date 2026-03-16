const router = require('express').Router();
const { loginDoctor, registerDoctor } = require('../controllers/authController');

router.post('/doctor/login', loginDoctor)
router.post('/doctor/singup', registerDoctor)

module.exports = router;