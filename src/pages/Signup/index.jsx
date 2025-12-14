import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './login.module.css';

function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState(null);
  const [classes, setClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState(''); // для студента
  const [selectedClasses, setSelectedClasses] = useState([]); // для вчителя

  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:8080/classes')
      .then((res) => res.json())
      .then((data) => setClasses(data))
      .catch((err) => console.error('Помилка при завантаженні класів:', err));
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    setError(null);

    // Формуємо тіло запиту залежно від ролі
    const body = {
      email,
      password,
      role,
      ...(role === 'student' && { classId: selectedClass }),
      ...(role === 'teacher' && { classIds: selectedClasses }),
    };

    try {
      const response = await fetch('http://localhost:8080/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) throw new Error('Помилка реєстрації');

      const data = await response.json();
      console.log('Реєстрація успішна', data);

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      console.log('role', data.role);

      // Редірект після успішної реєстрації
      if (data.role === 'admin') navigate('/admin');
      else if (data.role === 'teacher') navigate('/teacher-classes');
      else navigate('/student-diary');
    } catch (error) {
      setError(error.message);
      console.error('Помилка:', error);
    }
  };

  // Обробка списку класів
  const handleTeacherClassesChange = (e) => {
    const options = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    );
    setSelectedClasses(options);
  };

  return (
    <section className={styles.container}>
      <p className={styles.title}>Реєстрація у системі</p>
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
        {/* Вибір ролі */}
        <select
          className={styles.input}
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>

        {/* Для студента — вибір одного класу */}
        {role === 'student' && (
          <select
            className={styles.input}
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            required
          >
            <option value="">Оберіть клас</option>
            {classes.map((cls) => (
              <option key={cls._id} value={cls._id}>
                {cls.name}
              </option>
            ))}
          </select>
        )}

        {/* Для вчителя — вибір декількох класів */}
        {role === 'teacher' && (
          <select
            multiple
            className={styles.input}
            value={selectedClasses}
            onChange={handleTeacherClassesChange}
            required
          >
            {classes.map((cls) => (
              <option key={cls._id} value={cls._id}>
                {cls.name}
              </option>
            ))}
          </select>
        )}

        <button type="submit" className={styles.button}>
          Зареєструватись
        </button>
      </form>
      <Link to={'/login'}>Натисніть якщо вже зареєстровані</Link>
    </section>
  );
}

export default Signup;
