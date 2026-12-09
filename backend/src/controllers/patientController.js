const db = require('../config/db');

exports.getAll = async (req, res, next) => {
  try { res.json((await db.query('SELECT * FROM patients ORDER BY id DESC')).rows); }
  catch (e) { next(e); }
};
exports.getOne = async (req, res, next) => {
  try {
    const { rows } = await db.query('SELECT * FROM patients WHERE id=$1', [req.params.id]);
    rows[0] ? res.json(rows[0]) : res.status(404).json({ message: 'Not found' });
  } catch (e) { next(e); }
};
exports.create = async (req, res, next) => {
  try {
    const { name, dob, gender, phone, address, blood_group } = req.body;
    const { rows } = await db.query(
      'INSERT INTO patients (name,dob,gender,phone,address,blood_group) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *',
      [name, dob, gender, phone, address, blood_group]
    );
    res.status(201).json(rows[0]);
  } catch (e) { next(e); }
};
exports.update = async (req, res, next) => {
  try {
    const { name, dob, gender, phone, address, blood_group } = req.body;
    const { rows } = await db.query(
      'UPDATE patients SET name=$1,dob=$2,gender=$3,phone=$4,address=$5,blood_group=$6 WHERE id=$7 RETURNING *',
      [name, dob, gender, phone, address, blood_group, req.params.id]
    );
    res.json(rows[0]);
  } catch (e) { next(e); }
};
exports.remove = async (req, res, next) => {
  try { await db.query('DELETE FROM patients WHERE id=$1', [req.params.id]); res.status(204).end(); }
  catch (e) { next(e); }
};
