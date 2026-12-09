const router = require('express').Router();
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const c = require('../controllers/patientController');

router.use(auth);
router.get('/', c.getAll);
router.get('/:id', c.getOne);
router.post('/', roleCheck('admin', 'receptionist', 'nurse'), c.create);
router.put('/:id', roleCheck('admin', 'receptionist', 'nurse', 'doctor'), c.update);
router.delete('/:id', roleCheck('admin'), c.remove);
module.exports = router;
