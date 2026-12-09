CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin','doctor','nurse','receptionist','pharmacist','patient'))
);

CREATE TABLE departments (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE doctors (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  department_id INT REFERENCES departments(id),
  specialization VARCHAR(100)
);

CREATE TABLE patients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  dob DATE,
  gender VARCHAR(10),
  phone VARCHAR(20),
  address TEXT,
  blood_group VARCHAR(5),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  patient_id INT REFERENCES patients(id),
  doctor_id INT REFERENCES doctors(id),
  appointment_time TIMESTAMP NOT NULL,
  status VARCHAR(20) DEFAULT 'scheduled'
);

CREATE TABLE medical_records (
  id SERIAL PRIMARY KEY,
  patient_id INT REFERENCES patients(id),
  doctor_id INT REFERENCES doctors(id),
  diagnosis TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE prescriptions (
  id SERIAL PRIMARY KEY,
  record_id INT REFERENCES medical_records(id),
  medicine VARCHAR(100),
  dosage VARCHAR(50),
  duration VARCHAR(50)
);

CREATE TABLE wards (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50),
  type VARCHAR(30)
);

CREATE TABLE beds (
  id SERIAL PRIMARY KEY,
  ward_id INT REFERENCES wards(id),
  bed_number VARCHAR(10),
  is_occupied BOOLEAN DEFAULT FALSE
);

CREATE TABLE lab_tests (
  id SERIAL PRIMARY KEY,
  patient_id INT REFERENCES patients(id),
  test_name VARCHAR(100),
  result TEXT,
  status VARCHAR(20) DEFAULT 'pending'
);

CREATE TABLE medicines (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  stock INT DEFAULT 0,
  price NUMERIC(10,2)
);

CREATE TABLE billing (
  id SERIAL PRIMARY KEY,
  patient_id INT REFERENCES patients(id),
  amount NUMERIC(10,2),
  status VARCHAR(20) DEFAULT 'unpaid',
  created_at TIMESTAMP DEFAULT NOW()
);
