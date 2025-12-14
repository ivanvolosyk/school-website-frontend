import { useEffect, useState } from "react";
import Card from "../../components/Card";
import styles from "./municipality.module.css";

function Municipality() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:8080/selfgovernment");
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setData(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <section className={styles.container}>
      <p className={styles.title}>Самоврядування</p>
      <div className={styles.list}>
        {data.map((card) => (
          <Card
            key={card.title}
            card={card}
            type={"selfgovernment"}
            url={"municipality"}
          />
        ))}
      </div>
    </section>
  );
}

export default Municipality;
