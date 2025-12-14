import { useEffect, useState } from "react";
import Card from "../../components/Card";
import styles from "./licenses.module.css";

function Licenses() {
  const [licenses, setLicenses] = useState([]);

  const fetchMetody = async () => {
    try {
      const response = await fetch("http://localhost:8080/licenses");
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setLicenses(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchMetody();
  }, []);

  return (
    <section className={styles.container}>
      <p className={styles.title}>Лізензії</p>
      <div className={styles.list}>
        {licenses.map((card) => (
          <Card
            key={card.title}
            card={card}
            url={"licenses"}
            type={"licenses"}
          />
        ))}
      </div>
    </section>
  );
}

export default Licenses;
