import { useEffect, useState } from 'react';
import { getPatients } from '../../services/patientService';

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  useEffect(() => { getPatients().then(setPatients); }, []);
  return (
    <div style={{ padding: 24 }}>
      <h2>Patients</h2>
      <table border="1" cellPadding="6">
        <thead><tr><th>ID</th><th>Name</th><th>Gender</th><th>Phone</th></tr></thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}><td>{p.id}</td><td>{p.name}</td><td>{p.gender}</td><td>{p.phone}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
