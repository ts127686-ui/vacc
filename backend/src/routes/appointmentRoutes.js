const router = require('express').Router();
const auth = require('../middleware/auth');
const db = require('../config/db');

router.use(auth);
router.get('/', async (req, res, next) => {
  try { res.json((await db.query('SELECT * FROM appointments ORDER BY appointment_time')).rows); }
  catch (e) { next(e); }
});
router.post('/', async (req, res, next) => {
  try {
    const { patient_id, doctor_id, appointment_time } = req.body;
    const { rows } = await db.query(
      'INSERT INTO appointments (patient_id,doctor_id,appointment_time) VALUES ($1,$2,$3) RETURNING *',
      [patient_id, doctor_id, appointment_time]
    );
    res.status(201).json(rows[0]);
  } catch (e) { next(e); }
});
module.exports = router;
