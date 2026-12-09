import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async () => {
    const { data } = await api.post('/auth/login', { email, password });
    login(data);
    navigate('/');
  };

  return (
    <div style={{ maxWidth: 320, margin: '100px auto' }}>
      <h2>HMS Login</h2>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /><br />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} /><br />
      <button onClick={submit}>Login</button>
    </div>
  );
}
