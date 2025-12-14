import { NavLink } from "react-router-dom";

import styles from "./header.module.css";

const Header = () => {
  const activeStyle = {
    fontWeight: "600",
  };

  return (
    <div className={styles.header}>
      <div className={styles.main}>
        <NavLink
          to="/"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Головна
        </NavLink>
        <NavLink
          to="/administration"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Адміністрація
        </NavLink>
        <NavLink
          to="/methodical-work"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Методична робота
        </NavLink>
        <NavLink
          to="/exams"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          ЗНО та ДПА
        </NavLink>
        <NavLink
          to="/admission-rules"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Правила прийому
        </NavLink>
      </div>
      <div className={styles.nav}>
        <img
          src="https://png.pngtree.com/png-clipart/20211017/original/pngtree-school-logo-png-image_6851480.png"
          alt="logo"
          className={styles.logo}
        />
        <NavLink
          to={`/#about`}
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Про заклад
        </NavLink>
        <NavLink
          to="/operation-mode"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Режим роботи закладу
        </NavLink>
        <NavLink
          to="https://drive.google.com/drive/folders/1As_jrjKWxHm5pj0Qpf9B5H-5IlTpbgMU"
          className={styles.link}
          target="_blank"
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Дистанційна освіта
        </NavLink>
        <NavLink
          to="/municipality"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Самоврядування
        </NavLink>
        <NavLink
          to="/achievement"
          className={styles.link}
          style={({ isActive }) => (isActive ? activeStyle : {})}
        >
          Досягнення
        </NavLink>
      </div>
    </div>
  );
};

export default Header;
