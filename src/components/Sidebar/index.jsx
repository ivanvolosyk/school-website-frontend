import { NavLink, useNavigate } from 'react-router-dom';
import styles from './sidebar.module.css';

function Sidebar() {
  const activeStyle = {
    fontWeight: '600',
  };

  const navigate = useNavigate();
  const role = localStorage.getItem('role'); // admin, teacher, student

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <section className={styles.container}>
      {role === 'admin' && (
        <>
          <NavLink
            to="/admin"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Адміністрація
          </NavLink>
          <NavLink
            to="/metody"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Методична робота
          </NavLink>
          <NavLink
            to="/admin-exams"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            ЗНО та ДПА
          </NavLink>
          <NavLink
            to="/admin-operation-mode"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Режим роботи закладу
          </NavLink>
          <NavLink
            to="/transparent"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Прозорість та інформаційна відкритість
          </NavLink>
          <NavLink
            to="/admin-psychologist"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Кабінет психолога
          </NavLink>
          <NavLink
            to="/admin-achievement"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Досягнення
          </NavLink>
          <NavLink
            to="/admin-history"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Історія
          </NavLink>
          <NavLink
            to="/admin-selfgovernment"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Самоврядування
          </NavLink>
          <NavLink
            to="/transparent/certification"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Сертифікація
          </NavLink>
          <NavLink
            to="/admin-classes"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Класи
          </NavLink>
        </>
      )}

      {role === 'teacher' && (
        <>
          <NavLink
            to="/teacher-classes"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Панель керування
          </NavLink>
        </>
      )}

      {role === 'student' && (
        <>
          <NavLink
            to="/student-diary"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Щоденник
          </NavLink>
          <NavLink
            to="/student-documents"
            className={styles.link}
            style={({ isActive }) => (isActive ? activeStyle : {})}
          >
            Підручники / документи
          </NavLink>
        </>
      )}

      <button
        style={{
          border: 'none',
          cursor: 'pointer',
          background: 'none',
          fontSize: '20px',
          marginTop: 'auto',
          textAlign: 'left',
          padding: '10px 0',
          width: '100%',
        }}
        onClick={handleLogout}
      >
        Вихід
      </button>
    </section>
  );
}

export default Sidebar;
