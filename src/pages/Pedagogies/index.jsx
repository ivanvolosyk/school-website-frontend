import { useEffect } from "react";
import { adminPersons } from "../../consts/consts";
import styles from "./pedagogies.module.css";

function Pedagogies() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <section className={styles.container}>
      <h1 className={styles.title}>Педагогічний колектив</h1>
      <div className={styles.list}>
        <div className={styles.row}>
          <p className={styles.name}>П І Б</p>
          <p className={styles.position}>Посада</p>
          <p className={styles.position}>Категорія, звання</p>
        </div>
        {adminPersons.map((person) => (
          <div className={styles.row}>
            <p className={styles.name}>{person.name}</p>
            <p className={styles.position}>{person.title}</p>
            <p className={styles.position}>{person.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Pedagogies;
