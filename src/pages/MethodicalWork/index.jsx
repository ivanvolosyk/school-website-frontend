import { useEffect, useState } from "react";
import Card from "../../components/Card";
import styles from "./methodicalWork.module.css";

function MethodicalWork() {
  const [metody, setMetody] = useState([]);

  const fetchMetody = async () => {
    try {
      const response = await fetch("http://localhost:8080/methodica");
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setMetody(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMetody();
  }, []);

  return (
    <section className={styles.container}>
      <p className={styles.title}>Методична робота</p>
      <div className={styles.list}>
        {metody.map((card) => (
          <Card
            key={card.title}
            card={card}
            url={"methodical-work"}
            type={"methodica"}
          />
        ))}
      </div>
    </section>
  );
}

export default MethodicalWork;
