import React, { useState } from 'react';
import styles from './login.module.css';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const response = await fetch('http://localhost:8080/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Помилка при вході');
      }

      const data = await response.json();

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      console.log("role", data.role);
      

      if (data.role === 'admin') navigate('/admin');
      else if (data.role === 'teacher') navigate('/teacher-classes');
      else navigate('/student-diary');
    } catch (error) {
      setError(error.message);
      console.error('Error:', error);
    }
  };

  return (
    <section className={styles.container}>
      <p className={styles.title}>Вхід у систему</p>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={handleLogin} className={styles.form}>
        <input
          type="email"
          placeholder="Ел адреса"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Пароль"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className={styles.button}>
          Увійти
        </button>
      </form>

      <Link to={'/signup'}>Натисніть якщо не зареєстровані</Link>
    </section>
  );
}

export default Login;
